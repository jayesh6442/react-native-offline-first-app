import { View, Text } from "react-native";
import { CATEGORIES } from "../../data/data";
import { CategoryCard } from "./CatagoryCard";

export function CategoryGrid() {
    return (
        <View className="mt-6 px-4">
            <Text className="text-lg font-bold mb-3">
                Categories
            </Text>

            <View className="flex-row flex-wrap">
                {CATEGORIES.map(category => (
                    <View key={category.id} className="w-1/3">
                        <CategoryCard category={category} />
                    </View>
                ))}
            </View>
        </View>
    );
}
