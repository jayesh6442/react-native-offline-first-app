import { View, Text, ScrollView, Pressable } from "react-native";
import { ProductCard } from "./ProductCard";

export function ProductSection({ title, products }: any) {
    return (
        <View className="mt-6">
            <View className="flex-row justify-between items-center px-4 mb-3">
                <Text className="text-lg font-bold">{title}</Text>
                <Pressable>
                    <Text className="text-purple-600 text-sm">See all</Text>
                </Pressable>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="pl-4"
            >
                {products.map((product: any) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </ScrollView>
        </View>
    );
}
