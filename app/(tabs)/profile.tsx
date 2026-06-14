import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { supabase } from "@/lib/supabase";

export default function ProfileScreen() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? "");
    });
  }, []);

  async function handleLogout() {
    Alert.alert("Sair", "Tem certeza que quer sair?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sair",
        style: "destructive",
        onPress: async () => { await supabase.auth.signOut(); },
      },
    ]);
  }

  return (
    <View className="flex-1 bg-slate-900 px-6">
      <View className="pt-16 pb-6">
        <Text className="text-3xl font-bold text-white">Perfil</Text>
      </View>

      <View className="bg-slate-800 rounded-2xl p-6 mb-4 border border-slate-700">
        <View className="w-16 h-16 bg-blue-600 rounded-full items-center justify-center mb-4">
          <Text className="text-white text-2xl font-bold">
            {email.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text className="text-slate-400 text-sm">E-mail</Text>
        <Text className="text-white text-base font-medium mt-1">{email}</Text>
      </View>

      <TouchableOpacity
        className="bg-red-600/20 border border-red-600/40 rounded-2xl py-4 items-center"
        onPress={handleLogout}
      >
        <Text className="text-red-400 font-semibold">Sair da conta</Text>
      </TouchableOpacity>
    </View>
  );
}
