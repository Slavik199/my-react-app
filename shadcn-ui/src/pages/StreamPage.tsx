import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Heart, Share2, Users, Gift, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import VideoPlayer from '@/components/VideoPlayer';
import ChatBox from '@/components/ChatBox';
import { Stream, streamsApi, paymentsApi, formatCurrency, formatRelativeTime } from '@/lib/api';

export default function StreamPage() {
  const { streamId } = useParams<{ streamId: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const [stream, setStream] = useState<Stream | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showTipDialog, setShowTipDialog] = useState(false);
  const [tipAmount, setTipAmount] = useState('');
  const [tipMessage, setTipMessage] = useState('');
  const [tipLoading, setTipLoading] = useState(false);

  // Mock current user - in real app this would come from auth context
  const currentUser = {
    id: 'user123',
    username: 'testuser',
    badges: ['subscriber']
  };

  useEffect(() => {
    if (streamId) {
      fetchStream();
    }
  }, [streamId]);

  const fetchStream = async () => {
    if (!streamId) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const response = await streamsApi.getStream(streamId);
      setStream(response.data);
    } catch (err: any) {
      console.error('Error fetching stream:', err);
      if (err.response?.status === 404) {
        setError(t('error.notFound'));
      } else {
        setError(t('error.network'));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    // TODO: Implement follow/unfollow API
    setIsFollowing(!isFollowing);
  };

  const handleTip = async () => {
    if (!stream || !tipAmount || tipLoading) return;
    
    try {
      setTipLoading(true);
      
      const amount = parseFloat(tipAmount);
      if (isNaN(amount) || amount <= 0) {
        alert('Введіть коректну суму');
        return;
      }

      const response = await paymentsApi.sendTip({
        streamerId: stream.userId,
        amount,
        currency: 'UAH',
        message: tipMessage.trim() || undefined,
      });

      // In real app, would redirect to payment URL
      console.log('Payment URL:', response.data.paymentUrl);
      alert(t('payment.success'));
      
      setShowTipDialog(false);
      setTipAmount('');
      setTipMessage('');
    } catch (err) {
      console.error('Error sending tip:', err);
      alert(t('payment.error'));
    } finally {
      setTipLoading(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: stream?.title || 'StreamUA',
          text: `Дивіться стрім "${stream?.title}" від ${stream?.user.displayName || stream?.user.username}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Посилання скопійовано!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-32"></div>
            <div className="grid lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3 space-y-4">
                <div className="aspect-video bg-muted rounded-lg"></div>
                <div className="h-6 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </div>
              <div className="h-96 bg-muted rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !stream) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">😕</div>
          <h1 className="text-2xl font-bold">{error || t('error.notFound')}</h1>
          <Button onClick={() => navigate('/')} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t('common.back')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        {/* Back button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          {t('common.back')}
        </Button>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main content */}
          <div className="lg:col-span-3 space-y-4">
            {/* Video player */}
            <VideoPlayer
              hlsUrl={stream.hlsUrl}
              isLive={stream.status === 'live'}
              title={stream.title}
              className="w-full"
            />

            {/* Stream info */}
            <div className="space-y-4">
              <div>
                <h1 className="text-2xl font-bold mb-2">{stream.title}</h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {stream.viewerCount} {t('stream.viewers')}
                  </div>
                  {stream.startedAt && (
                    <div>
                      Почато {formatRelativeTime(stream.startedAt)}
                    </div>
                  )}
                  <Badge variant={stream.status === 'live' ? 'destructive' : 'secondary'}>
                    {stream.status === 'live' ? '🔴 Прямий ефір' : 'Офлайн'}
                  </Badge>
                </div>
              </div>

              {/* Streamer info and actions */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-lg font-semibold">
                        {stream.user.username[0].toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-semibold">
                          {stream.user.displayName || stream.user.username}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {stream.user.followerCount} підписників
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant={isFollowing ? "secondary" : "default"}
                        onClick={handleFollow}
                        className="gap-2"
                      >
                        <Heart className={`h-4 w-4 ${isFollowing ? 'fill-current' : ''}`} />
                        {isFollowing ? 'Підписаний' : t('stream.follow')}
                      </Button>
                      
                      <Dialog open={showTipDialog} onOpenChange={setShowTipDialog}>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="gap-2">
                            <Gift className="h-4 w-4" />
                            {t('stream.tip')}
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Підтримати стрімера</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <label className="text-sm font-medium">Сума (грн)</label>
                              <div className="flex gap-2 mt-1">
                                <Input
                                  type="number"
                                  value={tipAmount}
                                  onChange={(e) => setTipAmount(e.target.value)}
                                  placeholder="0"
                                  min="1"
                                  step="1"
                                />
                                <div className="flex gap-1">
                                  {[10, 50, 100, 500].map((amount) => (
                                    <Button
                                      key={amount}
                                      variant="outline"
                                      size="sm"
                                      onClick={() => setTipAmount(amount.toString())}
                                    >
                                      {amount}
                                    </Button>
                                  ))}
                                </div>
                              </div>
                            </div>
                            
                            <div>
                              <label className="text-sm font-medium">Повідомлення (необов'язково)</label>
                              <Textarea
                                value={tipMessage}
                                onChange={(e) => setTipMessage(e.target.value)}
                                placeholder="Залиште повідомлення для стрімера..."
                                maxLength={200}
                                className="mt-1"
                              />
                            </div>
                            
                            <div className="flex gap-2">
                              <Button
                                onClick={handleTip}
                                disabled={!tipAmount || tipLoading}
                                className="flex-1"
                              >
                                {tipLoading ? 'Обробка...' : `Відправити ${formatCurrency(parseFloat(tipAmount) || 0)}`}
                              </Button>
                              <Button
                                variant="outline"
                                onClick={() => setShowTipDialog(false)}
                              >
                                Скасувати
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <Button variant="outline" size="icon" onClick={handleShare}>
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  {stream.description && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                        {stream.description}
                      </p>
                    </div>
                  )}
                  
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge variant="secondary">
                      {t(`category.${stream.category}`)}
                    </Badge>
                    {stream.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                    <Badge variant="outline">
                      {stream.language === 'uk' ? '🇺🇦 Українська' : 
                       stream.language === 'en' ? '🇺🇸 English' : 
                       stream.language === 'ru' ? '🇷🇺 Русский' : stream.language}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Chat sidebar */}
          <div className="lg:col-span-1">
            <ChatBox
              streamId={stream.id}
              currentUser={currentUser}
              className="h-[600px] lg:h-[calc(100vh-8rem)] sticky top-4"
            />
          </div>
        </div>
      </div>
    </div>
  );
}