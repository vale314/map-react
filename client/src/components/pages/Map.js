import React, {
  useContext,
  useEffect,
  Fragment,
  useState,
  createRef,
} from "react";

import $ from "jquery";
import "jquery-mapael";
import "../../../node_modules/jquery-mapael/js/maps/mexico";

import AuthContext from "../../context/auth/authContext";
import AlertContext from "../../context/alert/alertContext";
import ScrapingContext from "../../context/scraping/scrapingContext";

import { elems, arrayJSON } from "./var";

import Button from "@material-ui/core/Button";

import MaterialTable from "material-table";

const Map = () => {
  const authContext = useContext(AuthContext);
  const scrapingContext = useContext(ScrapingContext);
  const alertContext = useContext(AlertContext);

  const { setAlert } = alertContext;
  const { rows, load, sendInfTable } = scrapingContext;

  const tableRef = createRef();

  const [user, setState] = useState({
    data: [],
    rows: [],
    arrayJSON: {},
    columns: [
      {
        title: "DISCIPLINA",
        field: "DISCIPLINA",
      },
      {
        title: "SUBDISCIPLINA",
        field: "SUBDISCIPLINA",
      },
      {
        title: "ESPECIAL",
        field: "ESPECIAL",
      },
      {
        title: "ESTADO",
        field: "ESTADO",
      },
    ],
  });

  const { columns } = user;

  const bestCopyEver = (src) => {
    return Object.assign({}, src);
  };

  const isEmpty = (obj) => {
    for (var key in obj) {
      if (obj.hasOwnProperty(key)) return false;
    }
    return true;
  };

  useEffect(() => {
    authContext.loadUser();
    //eslint-disable-next-line
  }, []);

  useEffect(() => {
    setState((prevState) => {
      return { ...prevState, rows: rows };
    });
  }, [rows]);

  const found = (i) => elems.find((element) => element == i);

  const algorithm = (array) => {
    var arrayJSONL = bestCopyEver(arrayJSON);
    elems.map((i) => {
      arrayJSONL[i].value = "0";
    });
    array.map((i) => {
      if (
        i.ESTADO !== undefined &&
        i.ESTADO !== "" &&
        i.ESTADO !== "NO DISPONIBLE" &&
        found(i.ESTADO) != undefined
      ) {
        arrayJSONL[i.ESTADO].value++;
        arrayJSONL[i.ESTADO].value = arrayJSONL[i.ESTADO].value.toString();
        arrayJSONL[i.ESTADO].tooltip.content = arrayJSONL[
          i.ESTADO
        ].tooltip.content.replace(/[0-9]/g, "");

        arrayJSONL[i.ESTADO].tooltip.content = arrayJSONL[
          i.ESTADO
        ].tooltip.content.concat(arrayJSONL[i.ESTADO].value);
      }
    });
    setState((prevState) => {
      return { ...prevState, arrayJSON: arrayJSONL };
    });
  };

  const onSubmit = () => {
    if (tableRef.current) {
      if (
        !Array.isArray(tableRef.current.state.data) ||
        tableRef.current.state.data.length === 0
      ) {
        return setAlert("PorFavor Ingrese Un XLSX", "danger");
      }
      if (
        tableRef.current.state.searchText === "" ||
        tableRef.current.state.searchText === " "
      ) {
        return setAlert("Ingrese Un Input", "danger");
      }
      algorithm(tableRef.current.state.data);
      if (isEmpty(user.arrayJSON)) {
        return;
      }

      $(".mapcontainer").mapael({
        map: {
          name: "mexico",
          defaultArea: {
            attrs: {
              stroke: "#fff",
              "stroke-width": 1,
            },
            attrsHover: {
              "stroke-width": 2,
            },
          },
        },
        legend: {
          area: {
            title: "Population of MEXICO by DISCIPLINA-SUB-ESPE",
            slices: [
              {
                min: 1,
                max: 10,
                attrs: {
                  fill: "#97e766",
                },
                label: "Less than de 10 PEOPLE And Major 1",
              },
              {
                min: 10,
                max: 100,
                attrs: {
                  fill: "#7fd34d",
                },
                label: "Between 10 and 100 PEOPLE",
              },
              {
                min: 100,
                max: 1000,
                attrs: {
                  fill: "#5faa32",
                },
                label: "Between 100 and 1000 PEOPLE",
              },
              {
                min: 1000,
                attrs: {
                  fill: "#3f7d1a",
                },
                label: "More than 1000  PEOPLE",
              },
            ],
          },
        },
        areas: arrayJSON,
      });
    }
  };

  return (
    <Fragment>
      <div style={{ marginTop: 20 }}>
        <MaterialTable
          title="Words Find In Text"
          columns={columns}
          data={rows}
          tableRef={tableRef}
          editable={{
            onRowAdd: (newData) =>
              new Promise((resolve) => {
                setTimeout(() => {
                  resolve();
                  setState((prevState) => {
                    const rows = [...prevState.rows];
                    rows.push(newData);
                    sendInfTable(rows);
                    return { ...prevState, rows };
                  });
                }, 100);
              }),
            onRowUpdate: (newData, oldData) =>
              new Promise((resolve) => {
                setTimeout(() => {
                  resolve();
                  if (oldData) {
                    setState((prevState) => {
                      const rows = [...prevState.rows];
                      if (typeof newData.token === "string") {
                        newData.token = newData.token.split(",");
                      }
                      rows[rows.indexOf(oldData)] = newData;
                      return { ...prevState, rows };
                    });
                  }
                }, 100);
              }),
            onRowDelete: (oldData) =>
              new Promise((resolve) => {
                setTimeout(() => {
                  resolve();
                  setState((prevState) => {
                    const rows = [...prevState.rows];
                    rows.splice(rows.indexOf(oldData), 1);
                    return { ...prevState, rows };
                  });
                }, 100);
              }),
          }}
        />
        <Button variant="contained" color="primary" onClick={onSubmit}>
          Enviar
        </Button>
      </div>
      <br />
      <div className="mapcontainer">
        <h1>Map with a legend for areas</h1>

        <div className="mapcontainer">
          <div className="map">
            <span>Alternative content for the map</span>
          </div>
          <div className="areaLegend">
            <span>Alternative content for the legend</span>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Map;
