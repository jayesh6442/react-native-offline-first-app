import { useEffect } from "react";
import "./global.css"
import { Button, Text, View } from "react-native";
import { initDB } from "./src";
import { addToCart } from "./src/domain/cart";

export default function Index() {

  useEffect(() => {
    initDB()
  }, [])
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        test
      </Text>
      <Button title="Insert Item " onPress={(() => addToCart('Product A '))}></Button>
    </View>
  );
}
