import { BottomNav } from "./components/BottomNav";
import { CategoryTabs } from "./components/CategoryTabs";
import { ProductGrid } from "./components/ProductGrid";
import { QuickActions } from "./components/QuickActions";
import { SearchBar } from "./components/SearchBar";
import { StatusBar } from "./components/StatusBar";

export default function App() {
  return (
    <main className="min-h-screen bg-neutral-200 font-sans text-primary">
      <div className="mx-auto min-h-[1624px] w-full max-w-[750px] overflow-hidden bg-surface shadow-2xl">
        <div className="sticky top-0 z-30 bg-gradient-to-b from-brand via-[#fff4a8] to-[#fffdf0] pb-3">
          <StatusBar />
          <SearchBar />
          <CategoryTabs />
        </div>

        <section className="px-5">
          <QuickActions />
        </section>

        <section className="px-5 pb-36 pt-3">
          <ProductGrid />
        </section>

        <BottomNav />
      </div>
    </main>
  );
}
