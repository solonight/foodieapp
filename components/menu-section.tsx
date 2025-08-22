import { MenuItemCard } from "./menu-item"
import type { MenuItem } from "@/lib/store"

interface MenuSectionProps {
  category: string
  items: MenuItem[]
}

export function MenuSection({ category, items }: MenuSectionProps) {
  if (items.length === 0) return null

  return (
    <section className="space-y-4">
      <h2 className="font-playfair text-2xl font-semibold text-foreground border-b border-border pb-2">{category}</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
