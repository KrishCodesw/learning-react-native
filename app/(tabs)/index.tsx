import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";
export default function Index() {
  return (
    <View style={stylesheet.view}>
      <Link
        href="/login"
        style={{
          width: 100,
          height: 20,
          backgroundColor: "green",
          borderRadius: 5,
          textAlign: "center",
        }}
      >
        Login Page
      </Link>
    </View>
  );
}

const stylesheet = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
