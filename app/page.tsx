import Image from "next/image";
import Three_images from "./component/no_functional_compnent/Three_images";
import FeaturesBannerHorizontal from "./component/no_functional_compnent/FeaturesBanner ";
import BestDeals from "./component/founctional_component/BestDeals ";
import ShopByCategory from "./component/founctional_component/ShopByCategory ";
import FeaturedProducts from "./component/founctional_component/Featured_Products";
import TwoImages from "./component/no_functional_compnent/TwoImages"; // Changed this line
import FourCategoryProducts from "./component/founctional_component/FourCategoryProducts";
import NewsletterSubscribe from "./component/founctional_component/NewsletterSubscribe";

export default function Home() {
  return (
    <div>
      <Three_images />
      <FeaturesBannerHorizontal />
      <BestDeals />
      <ShopByCategory />
      <FeaturedProducts />
      <TwoImages  />
      <FourCategoryProducts />
      <NewsletterSubscribe />
     
    
    </div>
  );
}
