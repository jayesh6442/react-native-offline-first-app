import { View, Text } from "react-native";

export function Header() {
    return (
        <View className="bg-purple-700 px-4 pt-12 pb-4">
            <Text className="text-white text-sm">Delivering to</Text>
            <Text className="text-white text-lg font-bold">
                Home • 7 mins
            </Text>
        </View>
    );
}
