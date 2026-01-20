import { PRODUCT_SECTIONS } from "../../data/products";
import { ProductSection } from "./ProductSection";

export function ProductSections() {
    return (
        <>
            {PRODUCT_SECTIONS.map(section => (
                <ProductSection
                    key={section.id}
                    title={section.title}
                    products={section.products}
                />
            ))}
        </>
    );
}
