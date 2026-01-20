import { useEffect, useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Checkbox } from 'primereact/checkbox'
import { Button } from 'primereact/button'
import type { Artwork, ApiResponse } from '../types/artwork'
import RowSelectOverlay from './RowSelectOverlay'

const ROWS_PER_PAGE = 12

export default function ArtTable() {

  const [rows, setRows] = useState<Artwork[]>([])
  const [page, setPage] = useState(1)
  const [totalRecords, setTotalRecords] = useState(0)

 
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())

  const [showOverlay, setShowOverlay] = useState(false)

 
  useEffect(() => {
    fetch(`https://api.artic.edu/api/v1/artworks?page=${page}`)
      .then(res => res.json())
      .then((json: ApiResponse) => {
        setRows(json.data)
        setTotalRecords(json.pagination.total)
      })
  }, [page])

  const toggleRow = (id: number) => {
    setSelectedIds(prev => {
      const copy = new Set(prev)
      if (copy.has(id)) {
        copy.delete(id)
      } else {
        copy.add(id)
      }
      return copy
    })
  }

  const selectAllCurrentPage = () => {
    setSelectedIds(prev => {
      const copy = new Set(prev)
      rows.forEach(r => copy.add(r.id))
      return copy
    })
  }

  const checkboxTemplate = (row: Artwork) => (
    <Checkbox
      checked={selectedIds.has(row.id)}
      onChange={() => toggleRow(row.id)}
    />
  )

  return (
    <>
      <div style={{ marginBottom: '10px' }}>
        <Button
          label="Custom Select"
          onClick={() => setShowOverlay(true)}
        />
        <Button
          label="Select Current Page"
          className="p-ml-3"
          onClick={selectAllCurrentPage}
        />
      </div>

      <DataTable
        value={rows}
        paginator
        rows={ROWS_PER_PAGE}
        totalRecords={totalRecords}
        lazy
        first={(page - 1) * ROWS_PER_PAGE}
        onPage={(e) => setPage((e.page ?? 0) + 1)}
      >
        <Column body={checkboxTemplate} header="Select" />
        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Origin" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start" />
        <Column field="date_end" header="End" />
      </DataTable>

      <RowSelectOverlay
        visible={showOverlay}
        onHide={() => setShowOverlay(false)}
        rows={rows}
        setSelectedIds={setSelectedIds}
      />
    </>
  )
}