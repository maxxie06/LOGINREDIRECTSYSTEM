import { View, Text, Button } from "react-native";
import { useContext } from "react";
import { useRouter } from "expo-router";
import { AuthContext } from "./_layout";

export default function Profile() {
  const router = useRouter();
  const { email } = useContext(AuthContext);

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Profile</Text>
      <Text>Email: {email}</Text>
      <Text>Status: Active</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Back" onPress={() => router.back()} />
      </View>
    </View>
  );
}