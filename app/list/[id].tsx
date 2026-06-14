import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { supabase } from "@/lib/supabase";

type Task = {
  id: string;
  title: string;
  done: boolean;
  assigned_to: string | null;
  due_date: string | null;
  created_at: string;
};

export default function ListDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [listTitle, setListTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState("");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchListAndTasks();

    const channel = supabase
      .channel(`tasks-${id}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "tasks", filter: `list_id=eq.${id}` }, fetchTasks)
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [id]);

  async function fetchListAndTasks() {
    const [{ data: list }, { data: taskData }] = await Promise.all([
      supabase.from("lists").select("title").eq("id", id).single(),
      supabase.from("tasks").select("*").eq("list_id", id).order("created_at"),
    ]);

    if (list) {
      setListTitle(list.title);
      navigation.setOptions({ title: list.title });
    }
    if (taskData) setTasks(taskData);
    setLoading(false);
  }

  async function fetchTasks() {
    const { data } = await supabase.from("tasks").select("*").eq("list_id", id).order("created_at");
    if (data) setTasks(data);
  }

  async function addTask() {
    if (!newTask.trim()) return;
    setAdding(true);
    const { error } = await supabase.from("tasks").insert({
      list_id: id,
      title: newTask.trim(),
    });
    setAdding(false);
    if (error) Alert.alert("Erro ao adicionar tarefa", error.message);
    else setNewTask("");
  }

  async function toggleTask(task: Task) {
    await supabase.from("tasks").update({ done: !task.done }).eq("id", task.id);
  }

  async function deleteTask(taskId: string) {
    Alert.alert("Remover tarefa", "Tem certeza?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Remover",
        style: "destructive",
        onPress: async () => {
          await supabase.from("tasks").delete().eq("id", taskId);
        },
      },
    ]);
  }

  const pending = tasks.filter((t) => !t.done);
  const done = tasks.filter((t) => t.done);

  if (loading) {
    return (
      <View className="flex-1 bg-slate-900 items-center justify-center">
        <ActivityIndicator color="#3b82f6" size="large" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-slate-900">
      <FlatList
        data={[...pending, ...done]}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 120 }}
        ListHeaderComponent={
          tasks.length > 0 ? (
            <Text className="text-slate-400 text-sm mb-4">
              {pending.length} pendente{pending.length !== 1 ? "s" : ""} · {done.length} concluída{done.length !== 1 ? "s" : ""}
            </Text>
          ) : (
            <View className="items-center mt-16 mb-8">
              <Text className="text-5xl mb-3">✅</Text>
              <Text className="text-slate-400 text-center">
                Nenhuma tarefa ainda.{"\n"}Adicione a primeira abaixo!
              </Text>
            </View>
          )
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            className={`flex-row items-center bg-slate-800 rounded-2xl p-4 mb-2 border ${
              item.done ? "border-slate-700 opacity-50" : "border-slate-700"
            }`}
            onPress={() => toggleTask(item)}
            onLongPress={() => deleteTask(item.id)}
          >
            <View
              className={`w-6 h-6 rounded-full border-2 mr-3 items-center justify-center ${
                item.done ? "bg-blue-600 border-blue-600" : "border-slate-500"
              }`}
            >
              {item.done && <Text className="text-white text-xs">✓</Text>}
            </View>
            <Text
              className={`flex-1 text-base ${
                item.done ? "text-slate-500 line-through" : "text-white"
              }`}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />

      <View className="absolute bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-6 py-4">
        <View className="flex-row gap-2">
          <TextInput
            className="flex-1 bg-slate-800 text-white rounded-xl px-4 py-3 text-base border border-slate-700"
            placeholder="Nova tarefa..."
            placeholderTextColor="#64748b"
            value={newTask}
            onChangeText={setNewTask}
            onSubmitEditing={addTask}
            returnKeyType="done"
          />
          <TouchableOpacity
            className="bg-blue-600 rounded-xl px-4 items-center justify-center"
            onPress={addTask}
            disabled={adding}
          >
            {adding ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text className="text-white text-xl font-bold">+</Text>
            )}
          </TouchableOpacity>
        </View>
        <Text className="text-slate-600 text-xs mt-2 text-center">
          Segure uma tarefa para remover
        </Text>
      </View>
    </View>
  );
}
