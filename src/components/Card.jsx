
import productTemplate from "../templates/Template";

export default function ProductCard({ product }) {
    return (
        <div
            dangerouslySetInnerHTML={{
                __html: productTemplate(product),
            }}
        />
    );
}
