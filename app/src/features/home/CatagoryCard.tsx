import { View, Text, Image, Pressable } from "react-native";

export function CategoryCard({ category }: any) {
    return (
        <Pressable className="flex-1 m-2">
            <View className="bg-gray-100 rounded-xl p-3 items-center">
                <Image
                    source={{ uri: category.image }}
                    className="h-16 w-16 rounded-full"
                />
                <Text
                    className="text-sm text-center mt-2 font-medium"
                    numberOfLines={2}
                >
                    {category.name}
                </Text>
            </View>
        </Pressable>
    );
}
