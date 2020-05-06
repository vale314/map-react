import React, { Component } from "react";

import MaterialTable from "material-table";
import Button from "@material-ui/core/Button";

export default class ExcelPage extends Component {
  constructor(props) {
    super(props);
    this.tableRef = React.createRef();
    this.state = {
      cols: [],
      rows: [],
      errorMessage: null,
      columns: [
        {
          title: "NOBILIS",
          field: "NOBILIS",
        },
        {
          title: "PATERNO",
          field: "PATERNO",
        },
        {
          title: "NOMBRE",
          field: "NOMBRE",
        },
        {
          title: "CAMPO",
          field: "CAMPO",
        },
        {
          title: "ESTADO",
          field: "ESTADO",
        },
      ],
    };
    this.onSubmit = this.onSubmit.bind(this);
  }

  onSubmit = (e, p) => {
    console.log(this.tableRef);
    if (this.tableRef.current) {
      //console.log(this.tableRef.current.state.data);
    }
  };

  UNSAFE_componentWillReceiveProps(props) {
    this.setState({
      cols: props.cols,
      rows: props.rows,
    });
  }

  render() {
    return (
      <>
        <div style={{ marginTop: 20 }}>
          <MaterialTable
            title="Words Find In Text"
            columns={this.state.columns}
            data={this.state.rows}
            tableRef={this.tableRef}
            editable={{
              onRowAdd: (newData) =>
                new Promise((resolve) => {
                  setTimeout(() => {
                    resolve();
                    this.setState((prevState) => {
                      const rows = [...prevState.rows];
                      rows.push(newData);
                      return { ...prevState, rows };
                    });
                  }, 100);
                }),
              onRowUpdate: (newData, oldData) =>
                new Promise((resolve) => {
                  setTimeout(() => {
                    resolve();
                    if (oldData) {
                      this.setState((prevState) => {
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
                    this.setState((prevState) => {
                      const rows = [...prevState.rows];
                      rows.splice(rows.indexOf(oldData), 1);
                      return { ...prevState, rows };
                    });
                  }, 100);
                }),
            }}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={(e) => this.onSubmit(e, "")}
          >
            Enviar
          </Button>
        </div>
      </>
    );
  }
}
