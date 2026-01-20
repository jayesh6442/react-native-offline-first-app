import { View, Text } from "react-native";

export function Banner() {
    return (
        <View className="mx-4 mt-4 rounded-xl bg-purple-100 p-4">
            <Text className="text-purple-700 text-lg font-bold">
                Delivering in 7 mins ⚡
            </Text>
            <Text className="text-purple-600 mt-1">
                Fresh groceries at your doorstep
            </Text>
        </View>
    );
}
