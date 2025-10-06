import React, { useState, useEffect, useRef } from 'react';
import { Send, Settings, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { ChatMessage, createWebSocketConnection, formatRelativeTime } from '@/lib/api';

interface ChatBoxProps {
  streamId: string;
  currentUser?: {
    id: string;
    username: string;
    badges?: string[];
  };
  className?: string;
}

export const ChatBox: React.FC<ChatBoxProps> = ({
  streamId,
  currentUser,
  className,
}) => {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>();

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // WebSocket connection
  useEffect(() => {
    connectWebSocket();
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [streamId, currentUser]);

  const connectWebSocket = () => {
    try {
      const token = localStorage.getItem('accessToken');
      const ws = createWebSocketConnection(streamId, token);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log('Connected to chat');
        setIsConnected(true);
        setIsLoading(false);
        
        // Join stream room
        ws.send(JSON.stringify({
          type: 'join_stream',
          data: { streamId }
        }));
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          handleWebSocketMessage(data);
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      ws.onclose = (event) => {
        console.log('Disconnected from chat', event.code, event.reason);
        setIsConnected(false);
        
        // Attempt to reconnect if not a normal closure
        if (event.code !== 1000 && event.code !== 1001) {
          reconnectTimeoutRef.current = setTimeout(() => {
            console.log('Attempting to reconnect...');
            connectWebSocket();
          }, 3000);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        setIsConnected(false);
        setIsLoading(false);
      };
    } catch (error) {
      console.error('Error creating WebSocket connection:', error);
      setIsLoading(false);
    }
  };

  const handleWebSocketMessage = (data: any) => {
    switch (data.type) {
      case 'chat_message':
        setMessages(prev => [...prev.slice(-99), data.data]); // Keep last 100 messages
        break;
      
      case 'user_presence':
        if (data.data.type === 'user_count') {
          setOnlineUsers(data.data.count);
        }
        break;
      
      case 'system':
        setMessages(prev => [...prev.slice(-99), {
          id: Date.now().toString(),
          streamId,
          userId: 'system',
          username: 'System',
          message: data.data.message,
          messageType: 'system',
          badges: [],
          createdAt: new Date().toISOString(),
        }]);
        break;
      
      case 'donation':
        setMessages(prev => [...prev.slice(-99), {
          id: Date.now().toString(),
          streamId,
          userId: data.data.fromUserId,
          username: data.data.fromUsername,
          message: `Підтримав на ${data.data.amount} грн${data.data.message ? `: ${data.data.message}` : ''}`,
          messageType: 'donation',
          badges: ['supporter'],
          createdAt: new Date().toISOString(),
        }]);
        break;
      
      case 'moderation':
        // Handle moderation actions (timeouts, bans, etc.)
        setMessages(prev => [...prev.slice(-99), {
          id: Date.now().toString(),
          streamId,
          userId: 'system',
          username: 'Модератор',
          message: `${data.data.targetUsername} отримав ${data.data.action} (${data.data.reason})`,
          messageType: 'system',
          badges: [],
          createdAt: new Date().toISOString(),
        }]);
        break;
      
      default:
        console.log('Unknown message type:', data.type);
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !isConnected || !currentUser || !wsRef.current) {
      return;
    }

    const messageData = {
      type: 'chat_message',
      data: {
        message: newMessage.trim(),
        emotes: [] // TODO: Add emote parsing
      }
    };

    wsRef.current.send(JSON.stringify(messageData));
    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getBadgeColor = (badge: string): string => {
    switch (badge) {
      case 'streamer': return 'bg-purple-600';
      case 'moderator': return 'bg-green-600';
      case 'subscriber': return 'bg-blue-600';
      case 'vip': return 'bg-yellow-600';
      case 'supporter': return 'bg-pink-600';
      default: return 'bg-gray-600';
    }
  };

  const getBadgeText = (badge: string): string => {
    switch (badge) {
      case 'streamer': return 'Стрімер';
      case 'moderator': return 'Мод';
      case 'subscriber': return 'Підписник';
      case 'vip': return 'VIP';
      case 'supporter': return 'Підтримка';
      default: return badge;
    }
  };

  return (
    <div className={cn(
      "flex flex-col bg-card border rounded-lg overflow-hidden",
      className
    )}>
      {/* Chat header */}
      <div className="flex items-center justify-between p-3 border-b bg-muted/50">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-sm">{t('stream.chat')}</h3>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <div className={cn(
              "w-2 h-2 rounded-full",
              isConnected ? "bg-green-500" : "bg-red-500"
            )} />
            {isConnected ? t('chat.connected') : t('chat.disconnected')}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="h-3 w-3" />
            {onlineUsers}
          </div>
          <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
            <Settings className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Messages area */}
      <ScrollArea className="flex-1 p-2" style={{ height: '300px' }}>
        <div className="space-y-2">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground text-sm py-8">
              {isConnected ? 'Чат порожній. Будьте першими!' : 'Підключення до чату...'}
            </div>
          )}
          
          {messages.map((message) => (
            <div key={message.id} className="flex flex-col gap-1">
              <div className="flex items-start gap-2 text-sm">
                <div className="flex items-center gap-1 min-w-0">
                  {/* User badges */}
                  {message.badges.map((badge) => (
                    <Badge
                      key={badge}
                      variant="secondary"
                      className={cn(
                        "text-xs px-1 py-0 h-4 text-white",
                        getBadgeColor(badge)
                      )}
                    >
                      {getBadgeText(badge)}
                    </Badge>
                  ))}
                  
                  {/* Username */}
                  <span className={cn(
                    "font-medium truncate",
                    message.messageType === 'system' && "text-muted-foreground",
                    message.messageType === 'donation' && "text-pink-600 font-semibold"
                  )}>
                    {message.username}:
                  </span>
                </div>
                
                {/* Timestamp */}
                <span className="text-xs text-muted-foreground ml-auto flex-shrink-0">
                  {formatRelativeTime(message.createdAt)}
                </span>
              </div>
              
              {/* Message content */}
              <div className={cn(
                "text-sm break-words pl-2",
                message.messageType === 'system' && "text-muted-foreground italic",
                message.messageType === 'donation' && "text-pink-600 font-medium bg-pink-50 dark:bg-pink-950/20 p-2 rounded"
              )}>
                {message.message}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Message input */}
      <div className="p-3 border-t">
        {currentUser ? (
          <div className="flex gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t('chat.placeholder')}
              disabled={!isConnected}
              maxLength={500}
              className="flex-1"
            />
            <Button
              size="sm"
              onClick={sendMessage}
              disabled={!newMessage.trim() || !isConnected}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="text-center text-sm text-muted-foreground py-2">
            {t('chat.loginToChat')}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatBox;