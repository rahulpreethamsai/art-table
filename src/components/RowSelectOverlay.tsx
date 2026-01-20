import { useState } from 'react'
import { Dialog } from 'primereact/dialog'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import type { Artwork } from '../types/artwork'

interface Props {
  visible: boolean
  onHide: () => void
  rows: Artwork[]
  setSelectedIds: React.Dispatch<React.SetStateAction<Set<number>>>
}

export default function RowSelectOverlay({
  visible,
  onHide,
  rows,
  setSelectedIds
}: Props) {

  const [count, setCount] = useState('')

  const handleSelect = () => {
    const n = Number(count)
    if (!n || n <= 0) return

    const limited = rows.slice(0, n)

    setSelectedIds(prev => {
      const copy = new Set(prev)
      limited.forEach(r => copy.add(r.id))
      return copy
    })

    setCount('')
    onHide()
  }

  return (
    <Dialog header="Select Rows" visible={visible} onHide={onHide}>
      <InputText
        value={count}
        onChange={(e) => setCount(e.target.value)}
        placeholder="Enter number"
      />
      <Button label="Select" onClick={handleSelect} className="p-ml-2" />
    </Dialog>
  )
}