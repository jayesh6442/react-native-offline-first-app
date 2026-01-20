import { ScrollView } from "react-native";
import { Header } from "../../components/Header";
import { SearchBar } from "../../components/SearchBar";
import { Banner } from "../../components/Banner";
import { CategoryGrid } from "./CategoryGrid";
import { ProductSections } from "../products/ProductSections";

export function HomeScreen() {
    return (
        <ScrollView
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            className="flex-1 bg-white">
            <Header />
            <SearchBar />
            <Banner />
            <CategoryGrid />
            <ProductSections />
        </ScrollView>
    );
}
