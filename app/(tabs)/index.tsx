import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  ActivityIndicator,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { supabase } from "@/lib/supabase";

type TaskList = {
  id: string;
  title: string;
  owner_id: string;
  created_at: string;
  task_count?: number;
};

export default function ListsScreen() {
  const [lists, setLists] = useState<TaskList[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [creating, setCreating] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id ?? null));
    fetchLists();

    const channel = supabase
      .channel("lists-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "lists" }, fetchLists)
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  async function fetchLists() {
    const { data, error } = await supabase
      .from("lists")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setLists(data);
    setLoading(false);
  }

  async function createList() {
    if (!newTitle.trim()) return;
    setCreating(true);
    const { data: { user } } = await supabase.auth.getUser();
    const { error } = await supabase.from("lists").insert({
      title: newTitle.trim(),
      owner_id: user!.id,
    });
    setCreating(false);
    if (error) {
      Alert.alert("Erro ao criar lista", error.message);
    } else {
      setNewTitle("");
      setModalVisible(false);
    }
  }

  if (loading) {
    return (
      <View className="flex-1 bg-slate-900 items-center justify-center">
        <ActivityIndicator color="#3b82f6" size="large" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-slate-900">
      <View className="pt-16 pb-4 px-6">
        <Text className="text-3xl font-bold text-white">Minhas Listas</Text>
        <Text className="text-slate-400 mt-1">Toque em uma lista para ver as tarefas</Text>
      </View>

      <FlatList
        data={lists}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
        ListEmptyComponent={
          <View className="items-center mt-20">
            <Text className="text-5xl mb-4">📋</Text>
            <Text className="text-slate-400 text-center">
              Nenhuma lista ainda.{"\n"}Crie sua primeira lista!
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            className="bg-slate-800 rounded-2xl p-4 mb-3 border border-slate-700"
            onPress={() => router.push(`/list/${item.id}`)}
          >
            <View className="flex-row items-center justify-between">
              <Text className="text-white text-lg font-semibold flex-1">{item.title}</Text>
              {item.owner_id === userId && (
                <View className="bg-blue-600/20 px-2 py-1 rounded-lg">
                  <Text className="text-blue-400 text-xs font-medium">Minha</Text>
                </View>
              )}
            </View>
            <Text className="text-slate-500 text-sm mt-1">
              {new Date(item.created_at).toLocaleDateString("pt-BR")}
            </Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        className="absolute bottom-8 right-6 bg-blue-600 w-16 h-16 rounded-full items-center justify-center shadow-lg"
        onPress={() => setModalVisible(true)}
      >
        <Text className="text-white text-3xl leading-8">+</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-slate-800 rounded-t-3xl px-6 pt-6 pb-10">
            <Text className="text-white text-xl font-bold mb-4">Nova Lista</Text>
            <TextInput
              className="bg-slate-700 text-white rounded-xl px-4 py-3 mb-4 text-base"
              placeholder="Nome da lista..."
              placeholderTextColor="#64748b"
              value={newTitle}
              onChangeText={setNewTitle}
              autoFocus
            />
            <TouchableOpacity
              className="bg-blue-600 rounded-xl py-4 items-center mb-3"
              onPress={createList}
              disabled={creating}
            >
              {creating ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-white font-semibold text-base">Criar Lista</Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { setModalVisible(false); setNewTitle(""); }}>
              <Text className="text-center text-slate-400">Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
