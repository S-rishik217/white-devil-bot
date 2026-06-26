import { useState, useCallback } from 'react';
import { Message, ChatState } from '../types/chat';
import { generateId } from '../utils/helpers';
import { supabase } from '../lib/supabase';

export function useChat() {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
  });

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || state.isLoading) return;

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));

    try {
      const { data, error: invokeError } = await supabase.functions.invoke('chat', {
        body: { message: content.trim() },
      });

      if (invokeError) {
        throw new Error(invokeError.message || 'Failed to reach chat service');
      }

      if (!data || data.error) {
        throw new Error(data?.error || 'No response from chat service');
      }

      const aiMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: data.reply,
        timestamp: new Date(data.timestamp * 1000),
      };

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, aiMessage],
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
    }
  }, [state.isLoading]);

  const clearChat = useCallback(() => {
    setState({
      messages: [],
      isLoading: false,
      error: null,
    });
  }, []);

  const retryLast = useCallback(() => {
    const lastUserMessage = [...state.messages].reverse().find(m => m.role === 'user');
    if (lastUserMessage) {
      setState(prev => ({
        ...prev,
        messages: prev.messages.slice(0, -1),
        error: null,
      }));
      sendMessage(lastUserMessage.content);
    }
  }, [state.messages, sendMessage]);

  return {
    ...state,
    sendMessage,
    clearChat,
    retryLast,
  };
}
