import CabHero from "./home/CabHero";
import CabOffers from "./home/CabOffers";
import PopularRoutes from "./home/PopularRoutes";




export const metadata = {
  title: "Book Cabs",
  description: "Outstation & local cab booking – transparent prices, 24x7 support.",
};

export default function Page() {
  return (
    <main>
    <CabHero/>
    <CabOffers/>
    <PopularRoutes/>
    
    </main>
  );
}
