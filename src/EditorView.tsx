import { useEffect, useState } from "react";
import { DropdownSelector } from "./dropdown-selector";

type TableData = {
  columnHeaders: string[];
  rowData: string[][];
};

export const EditorView = () => {
  const [databases, setDatabases] = useState<string[]>([]);
  const [schemas, setSchemas] = useState<string[]>([]);
  const [tables, setTables] = useState<string[]>([]);

  const [selectedDatabase, setSelectedDatabase] = useState("");
  const [selectedSchema, setSelectedSchema] = useState("");
  const [selectedTable, setSelectedTable] = useState("");

  const [tableData, setTableData] = useState<TableData | null>(null);

  const [activeDropdownId, setActiveDropdownId] = useState<string>();

  const fetchDatabases = async () => {
    const res = await fetch("http://localhost:13000/databases");
    const data = (await res.json()) as { datname: string }[];
    const databaseNames = data.map((d) => d.datname);
    setDatabases(databaseNames);
  };

  const fetchSchemas = async (databaseName: string) => {
    const res = await fetch(
      `http://localhost:13000/schemas?database=${databaseName}`
    );
    const data = await res.json();
    setSchemas(data);
  };

  const fetchTables = async (schemaName: string) => {
    const res = await fetch(
      `http://localhost:13000/tables?database=${selectedDatabase}&schema=${schemaName}`
    );
    const data = await res.json();
    setTables(data);
  };

  const fetchTableData = async (tableName: string) => {
    const res = await fetch(
      `http://localhost:13000/table-preview?database=${selectedDatabase}&schema=${selectedSchema}&table=${tableName}`
    );
    const { columns, rows } = await res.json();
    setTableData({ columnHeaders: columns, rowData: rows });
  };

  useEffect(() => {
    fetchDatabases();
  }, []);

  return (
    <div className="editor-view m-8">
      <h1 className="text-3xl">Editor View</h1>
      <div className="flex gap-4 mt-8">
        <DropdownSelector
          id="dropdown-databases"
          value={selectedDatabase || "Select a database..."}
          options={databases}
          activeId={activeDropdownId}
          setActiveId={setActiveDropdownId}
          width={200}
          onOptionSelect={(option) => {
            setSelectedDatabase(option);
            fetchSchemas(option);
            setTables([]);
            setSchemas([]);
            setSelectedSchema("");
            setSelectedTable("");
            setTableData(null);
          }}
          label="Databases"
        />
        <DropdownSelector
          id="dropdown-schemas"
          value={selectedSchema || "Select a schema..."}
          options={schemas}
          activeId={activeDropdownId}
          setActiveId={setActiveDropdownId}
          width={200}
          onOptionSelect={(option) => {
            setSelectedSchema(option);
            fetchTables(option);
            setTables([]);
            setSelectedTable("");
            setTableData(null);
          }}
          label="Schemas"
          disabled={!selectedDatabase}
        />
        <DropdownSelector
          id="dropdown-tables"
          value={selectedTable || "Select a table..."}
          options={tables}
          activeId={activeDropdownId}
          setActiveId={setActiveDropdownId}
          width={200}
          onOptionSelect={(option) => {
            setSelectedTable(option);
            fetchTableData(option);
          }}
          label="Tables"
          disabled={!selectedSchema}
        />
      </div>
      <h3>Query Input:</h3>
      <div className="editor-container">
        <textarea className="editor-textarea" />
        <button>Execute</button>
      </div>
      <h3>Results for {selectedTable} table:</h3>
      <table>
        <tr>
          {tableData?.columnHeaders.map((header) => (
            <th>{header}</th>
          ))}
        </tr>
        {tableData?.rowData.map((row) => {
          return (
            <tr>
              {Object.values(row).map((data) => (
                <td>{data}</td>
              ))}
            </tr>
          );
        })}
      </table>
    </div>
  );
};
