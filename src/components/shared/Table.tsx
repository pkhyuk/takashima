type TableRow = {
  label: string
  value: string | string[]
}

type TableProps = {
  rows: TableRow[]
}

const Table = ({ rows }: TableProps) => (
  <div className="table">
    {rows.map((row) => (
      <div className="table-row" key={row.label}>
        <div className="table-label">{row.label}</div>
        <div className="table-value">
          {Array.isArray(row.value)
            ? row.value.map((item) => <div key={item}>{item}</div>)
            : row.value}
        </div>
      </div>
    ))}
  </div>
)

export default Table
