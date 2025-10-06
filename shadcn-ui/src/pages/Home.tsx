import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, Filter, Users, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Stream, streamsApi, formatRelativeTime } from '@/lib/api';

const CATEGORIES = [
  'gaming',
  'music', 
  'talk',
  'art',
  'education',
  'sports',
  'other'
];

export default function Home() {
  const { t } = useTranslation();
  const [streams, setStreams] = useState<Stream[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');

  // Fetch streams
  useEffect(() => {
    fetchStreams();
  }, [selectedCategory, selectedLanguage]);

  const fetchStreams = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await streamsApi.getStreams({
        category: selectedCategory || undefined,
        language: selectedLanguage || undefined,
        limit: 20,
      });
      
      setStreams(response.data.streams);
    } catch (err) {
      console.error('Error fetching streams:', err);
      setError(t('error.network'));
    } finally {
      setLoading(false);
    }
  };

  // Filter streams by search query
  const filteredStreams = streams.filter(stream =>
    stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stream.user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stream.user.displayName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const StreamCard = ({ stream }: { stream: Stream }) => (
    <Link to={`/stream/${stream.id}`}>
      <Card className="group hover:shadow-lg transition-all duration-200 overflow-hidden">
        <div className="relative aspect-video bg-gray-900 overflow-hidden">
          {/* Thumbnail placeholder - in real app would be stream thumbnail */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 flex items-center justify-center">
            <div className="text-white/60">
              <Play className="h-12 w-12" />
            </div>
          </div>
          
          {/* Live indicator */}
          {stream.status === 'live' && (
            <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
              🔴 {t('home.live')}
            </div>
          )}
          
          {/* Viewer count */}
          <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
            <Users className="h-3 w-3" />
            {stream.viewerCount} {t('home.viewers')}
          </div>
          
          {/* Play overlay on hover */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-white/20 rounded-full p-3">
              <Play className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
        
        <CardContent className="p-4">
          <div className="space-y-2">
            {/* Stream title */}
            <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
              {stream.title}
            </h3>
            
            {/* Streamer info */}
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                {stream.user.username[0].toUpperCase()}
              </div>
              <span className="text-sm text-muted-foreground truncate">
                {stream.user.displayName || stream.user.username}
              </span>
            </div>
            
            {/* Category and tags */}
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary" className="text-xs">
                {t(`category.${stream.category}`)}
              </Badge>
              {stream.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
            
            {/* Stream info */}
            <div className="text-xs text-muted-foreground">
              {stream.startedAt && formatRelativeTime(stream.startedAt)}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              {t('home.title')}
            </h1>
            <p className="text-muted-foreground">
              {t('home.subtitle')}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder={t('common.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder={t('home.category')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">{t('common.all')}</SelectItem>
              {CATEGORIES.map((category) => (
                <SelectItem key={category} value={category}>
                  {t(`category.${category}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger className="w-full sm:w-32">
              <SelectValue placeholder="Мова" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Всі</SelectItem>
              <SelectItem value="uk">🇺🇦 UA</SelectItem>
              <SelectItem value="en">🇺🇸 EN</SelectItem>
              <SelectItem value="ru">🇷🇺 RU</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Featured section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">{t('home.featured')}</h2>
          
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="aspect-video bg-muted"></div>
                  <CardContent className="p-4 space-y-2">
                    <div className="h-4 bg-muted rounded"></div>
                    <div className="h-3 bg-muted rounded w-2/3"></div>
                    <div className="flex gap-2">
                      <div className="h-5 bg-muted rounded w-16"></div>
                      <div className="h-5 bg-muted rounded w-12"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {error && (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                ⚠️ {error}
              </div>
              <Button onClick={fetchStreams} variant="outline">
                Спробувати знову
              </Button>
            </div>
          )}

          {!loading && !error && filteredStreams.length === 0 && (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                📺 {t('home.noStreams')}
              </div>
              <p className="text-sm text-muted-foreground">
                {searchQuery && `Немає результатів для "${searchQuery}"`}
              </p>
            </div>
          )}

          {!loading && !error && filteredStreams.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredStreams.map((stream) => (
                <StreamCard key={stream.id} stream={stream} />
              ))}
            </div>
          )}
        </div>

        {/* Categories section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Популярні категорії</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="h-20 flex-col gap-2"
                onClick={() => setSelectedCategory(selectedCategory === category ? '' : category)}
              >
                <div className="text-2xl">
                  {category === 'gaming' && '🎮'}
                  {category === 'music' && '🎵'}
                  {category === 'talk' && '💬'}
                  {category === 'art' && '🎨'}
                  {category === 'education' && '📚'}
                  {category === 'sports' && '⚽'}
                  {category === 'other' && '📺'}
                </div>
                <span className="text-sm">{t(`category.${category}`)}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}