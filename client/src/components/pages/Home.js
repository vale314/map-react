import React, { useContext, useEffect, Fragment, useState } from "react";
import ReactWordcloud from "react-wordcloud";

import { Row, Col, Upload } from "antd";

import AuthContext from "../../context/auth/authContext";
import AlertContext from "../../context/alert/alertContext";
import ScrapingContext from "../../context/scraping/scrapingContext";

import Table from "../scraping/table";
import Text from "../scraping/text";
import Search from "../scraping/search";

import Button from "@material-ui/core/Button";
import FormGroup from "@material-ui/core/FormGroup";
import LinearProgress from "@material-ui/core/LinearProgress";
import FileCopyIcon from "@material-ui/icons/FileCopy";

import { ExcelRenderer } from "react-excel-renderer";

import Excel from "../excel/excelPage";

const Home = () => {
  const authContext = useContext(AuthContext);
  const scrapingContext = useContext(ScrapingContext);
  const alertContext = useContext(AlertContext);

  const { setAlert } = alertContext;
  const { sendUrl, text, cloudWords, load, sendUrlIA } = scrapingContext;

  const [user, setUser] = useState({
    url: "",
    IA: "IA",
    cols: [],
    rows: [],
  });

  const { IA, rows, cols } = user;

  useEffect(() => {
    authContext.loadUser();
    //eslint-disable-next-line
  }, []);

  useEffect(() => {
    console.log("INDEX");
    console.log(cloudWords);
  }, [cloudWords]);

  const options = {
    colors: ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd", "#8c564b"],
    enableTooltip: true,
    fontFamily: "impact",
    fontSizes: [20, 130],
    fontStyle: "normal",
    fontWeight: "normal",
    padding: 1,
    rotations: 3,
    rotationAngles: [0, 90],
    scale: "sqrt",
    spiral: "archimedean",
    transitionDuration: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "solid 1px #ddd",
    background: "#f0f0f0",
  };

  const fileHandler = (fileList) => {
    console.log("fileList", fileList);
    let fileObj = fileList;
    if (!fileObj) {
      setAlert("Please fill in all fields", "danger");
      return false;
    }
    console.log("fileObj.type:", fileObj.type);
    if (
      !(
        fileObj.type === "application/vnd.ms-excel" ||
        fileObj.type ===
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      )
    ) {
      setAlert("Please fill in all fields", "danger");
      return false;
    }
    //just pass the fileObj as parameter
    ExcelRenderer(fileObj, (err, resp) => {
      if (err) {
        console.log(err);
      } else {
        let newRows = [];
        resp.rows.slice(1).map((row, index) => {
          if (row && row !== "undefined") {
            newRows.push({
              key: index,
              NOBILIS: row[1],
              PATERNO: row[2],
              MATERNO: row[3],
              NOMBRE: row[4],
              NIVEL: row[5],
              AREA: row[6],
              CAMPO: row[7],
              DISCIPLINA: row[8],
              SUBDISCIPLINA: row[9],
              ESPECIAL: row[10],
              INSTITUCION: row[11],
              DEPENDENCIA: row[12],
              ESTADO: row[13],
              PAISADSCRIPCIÓN: row[14],
            });
          }
        });
        if (newRows.length === 0) {
          setAlert("Please fill in all fields", "danger");
          return false;
        } else {
          setUser({
            ...user,
            cols: resp.cols,
            rows: newRows,
          });
        }
      }
    });
    return false;
  };

  const onSubmit = (e, p) => {
    e.preventDefault();
    if (rows === "") {
      setAlert("Please fill in all fields", "danger");
    } else {
      if (p === "IA") {
        setUser({ ...user, IA: "IA" });
        sendUrlIA({
          array: rows,
        });
      } else {
        setUser({ ...user, IA: "WIA" });
        sendUrl({
          array: rows,
        });
      }
    }
  };

  return (
    <Fragment>
      <FormGroup>
        <h1>Importing Excel Component</h1>
        <Row gutter={16}>
          <Col
            span={8}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "5%",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <div className="page-title">Upload Farmer Data</div>
            </div>
          </Col>
        </Row>
        <div>
          <div>
            <Upload
              name="file"
              beforeUpload={fileHandler}
              onRemove={() => setUser({ ...user, rows: [] })}
              multiple={false}
            >
              <Button>
                <FileCopyIcon /> Click to Upload Excel File
              </Button>
            </Upload>
          </div>
        </div>
        <Excel rows={rows} cols={cols} />

        <LinearProgress hidden={!load} />

        <Button
          variant="contained"
          color="primary"
          disabled={load}
          onClick={(e) => onSubmit(e, "")}
        >
          Enviar
        </Button>

        <Button
          variant="contained"
          color="primary"
          disabled
          onClick={(e) => onSubmit(e, "IA")}
          style={{ background: "red" }}
        >
          Enviar Con IA
        </Button>
      </FormGroup>
      <div>
        <Table />
      </div>
      <div style={{ marginBottom: ".5rem" }}>
        <Search IA={IA} />
      </div>
      {cloudWords.length === 0 ? (
        <div> </div>
      ) : (
        <Fragment key="words">
          <ReactWordcloud words={cloudWords} options={options} />
        </Fragment>
      )}
    </Fragment>
  );
};

export default Home;
