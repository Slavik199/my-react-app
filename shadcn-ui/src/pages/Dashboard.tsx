import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Copy, Eye, EyeOff, RefreshCw, Play, Square, BarChart3, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { streamsApi, formatCurrency } from '@/lib/api';

const CATEGORIES = [
  'gaming',
  'music', 
  'talk',
  'art',
  'education',
  'sports',
  'other'
];

export default function Dashboard() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [streamKey, setStreamKey] = useState('');
  const [showStreamKey, setShowStreamKey] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [streamData, setStreamData] = useState({
    title: '',
    description: '',
    category: 'gaming',
    language: 'uk',
    tags: '',
  });

  // Mock analytics data
  const [analytics] = useState({
    totalViews: 1234,
    totalFollowers: 567,
    totalEarnings: 2450.50,
    avgViewers: 89,
    streamHours: 45.5,
    topCategory: 'gaming',
  });

  const rtmpUrl = 'rtmp://localhost:1935/live';

  useEffect(() => {
    // Generate or fetch stream key on component mount
    generateStreamKey();
  }, []);

  const generateStreamKey = async () => {
    try {
      setLoading(true);
      // In real app, this would call the API
      // const response = await streamsApi.generateStreamKey('user123');
      // setStreamKey(response.data.streamKey);
      
      // Mock stream key generation
      const mockStreamKey = `sk_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
      setStreamKey(mockStreamKey);
      toast.success('Новий ключ стріму згенеровано');
    } catch (error) {
      console.error('Error generating stream key:', error);
      toast.error('Помилка генерації ключа стріму');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} скопійовано в буфер обміну`);
  };

  const handleStreamStart = async () => {
    try {
      setLoading(true);
      
      if (!streamData.title.trim()) {
        toast.error('Введіть назву стріму');
        return;
      }

      // In real app, this would call the API to create/start stream
      // await streamsApi.createStream({
      //   title: streamData.title,
      //   description: streamData.description,
      //   category: streamData.category,
      //   language: streamData.language,
      //   tags: streamData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      // });

      setIsLive(true);
      toast.success('Стрім налаштовано! Почніть трансляцію в OBS Studio');
    } catch (error) {
      console.error('Error starting stream:', error);
      toast.error('Помилка запуску стріму');
    } finally {
      setLoading(false);
    }
  };

  const handleStreamStop = () => {
    setIsLive(false);
    toast.success('Стрім зупинено');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">{t('dashboard.title')}</h1>
          <p className="text-muted-foreground mt-2">
            Керуйте своїми стрімами та відстежуйте статистику
          </p>
        </div>

        <Tabs defaultValue="stream" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="stream">Стрім</TabsTrigger>
            <TabsTrigger value="analytics">Аналітика</TabsTrigger>
            <TabsTrigger value="earnings">Заробіток</TabsTrigger>
          </TabsList>

          {/* Stream Management Tab */}
          <TabsContent value="stream" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Stream Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>Налаштування стріму</CardTitle>
                  <CardDescription>
                    Налаштуйте метадані вашого стріму
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">{t('dashboard.streamTitle')}</Label>
                    <Input
                      id="title"
                      placeholder="Введіть назву стріму..."
                      value={streamData.title}
                      onChange={(e) => setStreamData({ ...streamData, title: e.target.value })}
                      maxLength={200}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">{t('dashboard.streamDescription')}</Label>
                    <Textarea
                      id="description"
                      placeholder="Опишіть ваш стрім..."
                      value={streamData.description}
                      onChange={(e) => setStreamData({ ...streamData, description: e.target.value })}
                      maxLength={500}
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">{t('dashboard.category')}</Label>
                      <Select
                        value={streamData.category}
                        onValueChange={(value) => setStreamData({ ...streamData, category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map((category) => (
                            <SelectItem key={category} value={category}>
                              {t(`category.${category}`)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="language">Мова</Label>
                      <Select
                        value={streamData.language}
                        onValueChange={(value) => setStreamData({ ...streamData, language: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="uk">🇺🇦 Українська</SelectItem>
                          <SelectItem value="en">🇺🇸 English</SelectItem>
                          <SelectItem value="ru">🇷🇺 Русский</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags">Теги (через кому)</Label>
                    <Input
                      id="tags"
                      placeholder="gaming, fps, ukrainian, cs2"
                      value={streamData.tags}
                      onChange={(e) => setStreamData({ ...streamData, tags: e.target.value })}
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-4">
                    <Badge variant={isLive ? "destructive" : "secondary"}>
                      {isLive ? '🔴 Прямий ефір' : '⚫ Офлайн'}
                    </Badge>
                    {isLive ? (
                      <Button onClick={handleStreamStop} variant="outline" size="sm">
                        <Square className="h-4 w-4 mr-2" />
                        {t('dashboard.stopStream')}
                      </Button>
                    ) : (
                      <Button onClick={handleStreamStart} disabled={loading} size="sm">
                        <Play className="h-4 w-4 mr-2" />
                        {loading ? 'Налаштування...' : t('dashboard.startStream')}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* RTMP Configuration */}
              <Card>
                <CardHeader>
                  <CardTitle>Налаштування OBS Studio</CardTitle>
                  <CardDescription>
                    Використовуйте ці дані для налаштування OBS
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>{t('dashboard.rtmpUrl')}</Label>
                    <div className="flex items-center gap-2">
                      <Input value={rtmpUrl} readOnly className="font-mono text-sm" />
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(rtmpUrl, 'RTMP URL')}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>{t('dashboard.streamKey')}</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        value={showStreamKey ? streamKey : '••••••••••••••••'}
                        readOnly
                        className="font-mono text-sm"
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setShowStreamKey(!showStreamKey)}
                      >
                        {showStreamKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(streamKey, 'Ключ стріму')}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    onClick={generateStreamKey}
                    disabled={loading}
                    className="w-full"
                  >
                    <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                    Згенерувати новий ключ
                  </Button>

                  <div className="bg-muted p-4 rounded-lg text-sm space-y-2">
                    <h4 className="font-semibold">Рекомендовані налаштування:</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• <strong>Кодек відео:</strong> x264</li>
                      <li>• <strong>Бітрейт:</strong> 2500 kbps (1080p) / 1200 kbps (720p)</li>
                      <li>• <strong>Keyframe інтервал:</strong> 2 секунди</li>
                      <li>• <strong>Кодек аудіо:</strong> AAC, 128 kbps</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Всього переглядів</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.totalViews.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">+12% від минулого місяця</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Підписники</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.totalFollowers.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">+5% від минулого місяця</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Середні глядачі</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.avgViewers}</div>
                  <p className="text-xs text-muted-foreground">+8% від минулого місяця</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Годин стрімів</CardTitle>
                  <Play className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.streamHours}</div>
                  <p className="text-xs text-muted-foreground">За цей місяць</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Статистика стрімів</CardTitle>
                <CardDescription>
                  Детальна аналітика ваших трансляцій
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Графіки та детальна аналітика будуть доступні після запуску стрімів</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Earnings Tab */}
          <TabsContent value="earnings" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Загальний заробіток</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(analytics.totalEarnings)}</div>
                  <p className="text-xs text-muted-foreground">За весь час</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Цього місяця</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(450.75)}</div>
                  <p className="text-xs text-muted-foreground">+15% від минулого</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Доступно для виводу</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(320.50)}</div>
                  <p className="text-xs text-muted-foreground">Мінімум: 100 грн</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Джерела доходу</CardTitle>
                <CardDescription>
                  Розподіл доходів за типами
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Підтримка (донати)</span>
                    <span className="font-medium">{formatCurrency(1200.25)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Підписки</span>
                    <span className="font-medium">{formatCurrency(890.50)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Віртуальна валюта</span>
                    <span className="font-medium">{formatCurrency(359.75)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Налаштування виплат</CardTitle>
                <CardDescription>
                  Налаштуйте спосіб отримання коштів
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <DollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Налаштування виплат будуть доступні після підключення платіжних систем</p>
                  <Button className="mt-4" variant="outline">
                    Налаштувати виплати
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}