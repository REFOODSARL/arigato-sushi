import type { MenuItem } from "@/types/menu"
import { Badge } from "@/components/ui/badge"

type Props = { item: MenuItem }

export default function MenuCard({ item }: Props) {
  const { id, title, price, old_price, discountPct, image, note } = item

  return (
    <div className="bg-card rounded-xl overflow-hidden card-shadow">
      <div className="relative h-56">
        {/* swap to next/image later if you want */}
        <img src={image} alt={title} className="w-full h-full object-cover" />
        {typeof discountPct === "number" ? (
          <div className="absolute top-3 left-3">
            <Badge>{`-${discountPct}%`}</Badge>
          </div>
        ) : null}
      </div>

      <div className="p-4">
        <h3 className="font-semibold">{title}</h3>
        {note ? (
          <p className="text-sm text-muted-foreground mt-1">{note}</p>
        ) : null}

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-bold">{price} Dhs</span>
          {typeof old_price === "number" ? (
            <span className="text-sm text-muted-foreground line-through">{old_price} Dhs</span>
          ) : null}
        </div>
      </div>
    </div>
  )
}
