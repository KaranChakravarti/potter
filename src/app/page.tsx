import { GhatCard as GhatCardComponent } from "@/components/GhatCard";
import { getUploadedGhats } from "@/lib/ghats";
import { getUploadedMemories } from "@/lib/memories";
import { getProducts } from "@/lib/products";
import { shuffle } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";
import { MemoryGallery } from "@/components/MemoryGallery";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const ghats = await getUploadedGhats();
  const uploadedMemories = await getUploadedMemories();
  const products = await getProducts();
  const shuffledMemories = shuffle(uploadedMemories);

  return (
    <main className="min-h-screen pt-24 pb-16 overflow-y-auto">
      <div className="flex flex-col items-center gap-16 px-4">

         {/* Ghats Section */}
        {ghats.length > 0 && (
          <div className="w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-softpink mb-10 font-headline text-center">
              Cultural Heritage
            </h1>
            <div className="flex flex-col gap-8">
              {ghats.map((ghat) => (
                <GhatCardComponent key={ghat.id} ghat={ghat} />
              ))}
            </div>
          </div>
        )}

        
         {/* Store / Marketplace Section */}
        {products && products.length > 0 && (
          <div className="w-full max-w-7xl mx-auto mt-8">
            <h1 className="text-4xl md:text-5xl font-bold text-softpink mb-10 font-headline text-center">
              Our Store
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {ghats.length === 0 && shuffledMemories.length === 0 && products.length === 0 && (
          <div className="flex items-center justify-center min-h-[60vh]">
            <p className="text-white/60 text-xl">No content added yet.</p>
          </div>
        )}

        {/* Collection / Memories Section */}
        {shuffledMemories && shuffledMemories.length > 0 && (
          <div className="w-full max-w-7xl mx-auto">
            <MemoryGallery memories={shuffledMemories} />
          </div>
        )}

       

       
      </div>
    </main>
  );
}
