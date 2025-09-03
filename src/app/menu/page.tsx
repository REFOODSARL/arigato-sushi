"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Hero from "@/components/hero"
import PillFilters from "@/components/pill-filters"
import StoreStatusChip from "@/components/store-status-chip"
import MenuCard from "@/components/menu-card"
import menuData from "@/data/menu-data.json"
import type { MenuData, MenuItem, Category } from "@/types/menu"

export default function MenuPage() {
  const data = {
    ...menuData,
    items: menuData.menuItems.map((item) => ({
      ...item,
      title: item.name, // Map 'name' to 'title'
      category_id: item.category, // Map 'category' to 'category_id'
    })),
    plateaux: menuData.plateaux.map((plateau) => ({
      ...plateau,
      title: plateau.name, // Map 'name' to 'title'
    })),
  } as MenuData
  const searchParams = useSearchParams()
  const [activeCategory, setActiveCategory] = useState<string>("tout")
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>(data.items || [])

  useEffect(() => {
    const categoryParam = searchParams.get("category")
    if (categoryParam) {
      setActiveCategory(categoryParam)
    }
  }, [searchParams])

  useEffect(() => {
    if (activeCategory === "tout") {
      setFilteredItems(data.items || [])
    } else {
      setFilteredItems((data.items || []).filter((item: MenuItem) => item.category_id === activeCategory))
    }
  }, [activeCategory, data.items])

  return (
    <div>
      <Hero
        title="Notre Menu"
        subtitle="Découvrez notre sélection de sushis et spécialités japonaises"
        showCTA={false}
      />

      <StoreStatusChip isClosed={false} />

      <PillFilters
        categories={data.categories.map((category) => ({
          ...category,
          order: category.order ?? 0, // Ensure 'order' is always a number
        }))}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main className="py-8">
        <div className="container mx-auto px-4">
          {filteredItems.length > 0 ? (
            <>
              <div className="mb-6">
                <h1 className="text-2xl font-bold">
                  {activeCategory === "tout"
                    ? "Tous nos plats"
                    : data.categories.find((cat: Category) => cat.id === activeCategory)?.title}
                </h1>
                <p className="text-muted-foreground">
                  {filteredItems.length} plat{filteredItems.length > 1 ? "s" : ""}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item: MenuItem) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun plat trouvé dans cette catégorie.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
