import React, { useState, useEffect, useContext } from "react";
import MaterialTable from "material-table";
import ScrapingContext from "../../context/scraping/scrapingContext";

export default function MaterialTableDemo() {
  const [state, setState] = useState({
    columns: [
      { title: "Word", field: "word" },
      { title: "Key", field: "token" },
    ],
    data: [],
  });

  const scrapingContext = useContext(ScrapingContext);
  const { data, updateDataFields } = scrapingContext;

  useEffect(() => {
    setState((prevState) => {
      return { ...prevState, data: data };
    });
  }, [data]);

  return (
    <React.StrictMode>
      <MaterialTable
        title="Words Find In Text"
        columns={state.columns}
        data={state.data}
        editable={{
          onRowAdd: (newData) =>
            new Promise((resolve) => {
              setTimeout(() => {
                resolve();
                setState((prevState) => {
                  const data = [...prevState.data];
                  data.push(newData);
                  updateDataFields(data);
                  return { ...prevState, data };
                });
              }, 100);
            }),
          onRowUpdate: (newData, oldData) =>
            new Promise((resolve) => {
              setTimeout(() => {
                resolve();
                if (oldData) {
                  setState((prevState) => {
                    const data = [...prevState.data];
                    if (typeof newData.token === "string") {
                      newData.token = newData.token.split(",");
                    }
                    data[data.indexOf(oldData)] = newData;
                    updateDataFields(data);
                    return { ...prevState, data };
                  });
                }
              }, 100);
            }),
          onRowDelete: (oldData) =>
            new Promise((resolve) => {
              setTimeout(() => {
                resolve();
                setState((prevState) => {
                  const data = [...prevState.data];
                  data.splice(data.indexOf(oldData), 1);
                  updateDataFields(data);
                  return { ...prevState, data };
                });
              }, 100);
            }),
        }}
      />
    </React.StrictMode>
  );
}
