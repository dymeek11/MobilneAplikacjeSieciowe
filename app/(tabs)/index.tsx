import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // formularz
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [userId, setUserId] = useState("");

  const API_URL = "https://jsonplaceholder.typicode.com/posts";

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(API_URL);

      if (!res.ok) {
        throw new Error("Błąd pobierania danych");
      }

      const data = await res.json();
      setPosts(data);
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async () => {
    if (!title || !body || !userId) {
      Alert.alert("Błąd", "Uzupełnij wszystkie pola");
      return;
    }

    try {
      const newPost = {
        title,
        body,
        userId: Number(userId),
      };

      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPost),
      });

      if (!res.ok) {
        throw new Error("Błąd wysyłania danych");
      }

      const data = await res.json();

      // dodaj lokalnie
      setPosts((prev) => [data, ...prev]);

      setTitle("");
      setBody("");
      setUserId("");

      Alert.alert("Sukces", "Dodano post");
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  const renderItem = ({ item }: { item: Post }) => {
    return (
      <View style={styles.card}>
        <Text style={styles.meta}>UserID: {item.userId}</Text>
        <Text style={styles.meta}>ID: {item.id}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.body}>{item.body}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Ładowanie postów...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Błąd: {error}</Text>
        <Pressable onPress={fetchPosts} style={styles.button}>
          <Text style={styles.buttonText}>Spróbuj ponownie</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mobilne aplikacje sieciowe</Text>

      {/* FORMULARZ */}
      <View style={styles.form}>
        <TextInput
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
        <TextInput
          placeholder="Body"
          value={body}
          onChangeText={setBody}
          style={styles.input}
          multiline
        />
        <TextInput
          placeholder="User ID"
          value={userId}
          onChangeText={setUserId}
          style={styles.input}
          keyboardType="numeric"
        />

        <Pressable style={styles.button} onPress={createPost}>
          <Text style={styles.buttonText}>Wyślij</Text>
        </Pressable>
      </View>

      {/* LISTA */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#f2f2f2",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  form: {
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 8,
    borderRadius: 6,
  },
  card: {
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  meta: {
    fontSize: 12,
    color: "#666",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5,
  },
  body: {
    fontSize: 14,
    marginTop: 5,
  },
  button: {
    backgroundColor: "#2e6ef7",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
});