"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  Check,
  Star,
  Filter,
  ArrowLeft,
} from "lucide-react";
import { Navbar, Footer, Section, SectionHeader } from "@/components/ui";
import { useCart, formatPrice } from "@/lib/cart";
import { products, categories, Product } from "@/lib/products";
import { cn } from "@/lib/utils";

function ProductCard({ product }: { product: Product }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);

  const isInCart = items.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      priceId: product.priceId,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group relative rounded-2xl border border-border bg-card overflow-hidden"
    >
      {/* Popular Badge */}
      {product.popular && (
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-data-blue text-white text-xs font-medium">
            <Star className="w-3 h-3 fill-current" />
            Popular
          </span>
        </div>
      )}

      {/* Image */}
      <div className="aspect-[4/3] bg-gradient-to-br from-data-blue/10 to-teal/10 flex items-center justify-center">
        <div className="text-6xl opacity-30">
          {product.category === "service" && "🛠️"}
          {product.category === "addon" && "⚡"}
          {product.category === "training" && "📚"}
          {product.category === "support" && "🎧"}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category */}
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {categories.find((c) => c.id === product.category)?.name}
        </span>

        {/* Name */}
        <h3 className="text-lg font-semibold mt-2 group-hover:text-data-blue transition-colors">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Features Preview */}
        {product.features && (
          <ul className="mt-4 space-y-1">
            {product.features.slice(0, 3).map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                <Check className="w-3 h-3 text-teal" />
                {feature}
              </li>
            ))}
            {product.features.length > 3 && (
              <li className="text-xs text-muted-foreground">
                +{product.features.length - 3} more features
              </li>
            )}
          </ul>
        )}

        {/* Price & Action */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
          <div>
            <span className="text-2xl font-bold text-data-blue">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="ml-2 text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={added}
            className={cn(
              "btn-primary py-2 px-4",
              added && "bg-teal hover:bg-teal"
            )}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                Added
              </>
            ) : isInCart ? (
              <>
                <ShoppingCart className="w-4 h-4" />
                Add More
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const { totalItems, openCart } = useCart();

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20">
        {/* Hero */}
        <Section variant="dark" className="relative overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-30" />
          <div className="relative z-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <SectionHeader
              label="Shop"
              title="Products & Services"
              subtitle="Professional services, add-ons, and support packages to help you get the most out of DataQuor."
              align="left"
            />

            {/* Cart Summary */}
            {totalItems > 0 && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={openCart}
                className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-data-blue text-white text-sm font-medium hover:bg-data-blue-600 transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                View Cart ({totalItems} items)
              </motion.button>
            )}
          </div>
        </Section>

        {/* Filters & Products */}
        <Section variant="default">
          {/* Category Filter */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                  selectedCategory === category.id
                    ? "bg-data-blue text-white"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                No products found in this category.
              </p>
            </div>
          )}
        </Section>

        {/* CTA */}
        <Section variant="gradient">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 font-display">
              Need a custom solution?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our team can create a tailored package that fits your specific needs
              and budget.
            </p>
            <Link href="/contact" className="btn-primary">
              Contact Sales
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

