import { View, Text, TextInput, Button, Alert } from "react-native";
import { useContext, useState } from "react";
import { useRouter } from "expo-router";
import { AuthContext } from "./_layout";

export default function Login() {
  const router = useRouter();
  const { setEmail, setIsLoggedIn } = useContext(AuthContext);

  const [inputEmail, setInputEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!inputEmail || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    setEmail(inputEmail);
    setIsLoggedIn(true);

    router.replace("/dashboard");
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Login</Text>

      <TextInput
        placeholder="Email"
        value={inputEmail}
        onChangeText={setInputEmail}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}