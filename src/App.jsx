import CategorySection from "./component/CategorySection";
import Footer from "./component/Footer";
import Header from "./component/Header";
import ProductSession from "./component/ProductSession";

export default function App() {
  const title = "Product Categories";
  const categories = [
    "electronic",
    "jewellery",
    "men wear",
    "women wear"
  ]
  return (
    <>
      <Header />
      <CategorySection />
      <ProductSession/>
      <Footer />
    </>
  );
}