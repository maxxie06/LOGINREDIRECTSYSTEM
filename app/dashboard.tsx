import { useRouter } from "expo-router";
import { useContext, useEffect } from "react";
import { Button, Text, View } from "react-native";
import { AuthContext } from "./_layout";

export default function Dashboard() {
  const router = useRouter();
  const { email, isLoggedIn, setIsLoggedIn } = useContext(AuthContext);

  // Authentication Guard
  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login");
    }
  }, [isLoggedIn, router]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    router.replace("/login");
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Welcome!</Text>
      <Text>Email: {email}</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Go to Profile" onPress={() => router.push("/profile")} />
      </View>

      <View style={{ marginTop: 10 }}>
        <Button title="Logout" onPress={handleLogout} />
      </View>
    </View>
  );
}