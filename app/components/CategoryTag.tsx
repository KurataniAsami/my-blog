type Props = {
  name: string
}

export default function CategoryTag({ name }:Props) {
  return (
    <span>
      <div className="text-purple-500 text-xs font-mono font-bold
        items-center mt-3 px-2 py-1 rounded border border-purple-400 
        uppercase tracking-widest inline-block cursor-pointer 
         hover:bg-gray-800 transition-colors"
      >
        #{name}
      </div>
    </span>
  )
}