import { View, TextInput } from "react-native";

export function SearchBar() {
    return (
        <View className="px-4 py-3 bg-white">
            <TextInput
                placeholder="Search for items"
                className="bg-gray-100 rounded-lg px-4 py-3"
            />
        </View>
    );
}
