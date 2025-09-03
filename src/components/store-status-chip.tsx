interface StoreStatusChipProps {
    isClosed: boolean
  }
  
  export default function StoreStatusChip({ isClosed }: StoreStatusChipProps) {
    if (!isClosed) return null
  
    return (
      <div className="container mx-auto px-4 py-2">
        <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg text-center text-sm font-medium">
          Store temporairement fermé
        </div>
      </div>
    )
  }
  