import "react-native-url-polyfill/auto";
import { createClient } from "@supabase/supabase-js";
import * as SecureStore from "expo-secure-store";

const ExpoSecureStoreAdapter = {
  getItem: (key: string) => SecureStore.getItemAsync(key),
  setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
  removeItem: (key: string) => SecureStore.deleteItemAsync(key),
};

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export type Database = {
  public: {
    Tables: {
      lists: {
        Row: {
          id: string;
          title: string;
          owner_id: string;
          created_at: string;
        };
        Insert: { title: string; owner_id: string };
        Update: { title?: string };
      };
      list_members: {
        Row: {
          id: string;
          list_id: string;
          user_id: string;
          email: string;
        };
        Insert: { list_id: string; user_id: string; email: string };
        Update: never;
      };
      tasks: {
        Row: {
          id: string;
          list_id: string;
          title: string;
          done: boolean;
          assigned_to: string | null;
          due_date: string | null;
          created_at: string;
        };
        Insert: {
          list_id: string;
          title: string;
          assigned_to?: string | null;
          due_date?: string | null;
        };
        Update: {
          title?: string;
          done?: boolean;
          assigned_to?: string | null;
          due_date?: string | null;
        };
      };
    };
  };
};
