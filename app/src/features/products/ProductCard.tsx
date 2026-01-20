import { View, Text, Image, Pressable } from "react-native";

export function ProductCard({ product }: any) {
    return (
        <Pressable className="mr-3 w-32">
            <View className="bg-white rounded-xl p-2 border">
                <Image
                    source={{ uri: product.image }}
                    className="h-20 w-full rounded-lg"
                />
                <Text
                    className="mt-2 text-sm font-medium"
                    numberOfLines={2}
                >
                    {product.name}
                </Text>
                <Text className="mt-1 text-xs text-gray-600">
                    ₹{product.price}
                </Text>
            </View>
        </Pressable>
    );
}
