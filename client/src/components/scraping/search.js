import React, { useContext, useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import FormLabel from "@material-ui/core/FormLabel";
import FormControl from "@material-ui/core/FormControl";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Button from "@material-ui/core/Button";
import Checkbox from "@material-ui/core/Checkbox";

import ScrapingContext from "../../context/scraping/scrapingContext";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
  },
  formControl: {
    margin: theme.spacing(3),
  },
}));

export default function Search({ IA }) {
  const classes = useStyles();
  const initialState = {
    adjetivo: false,
    adverbio: false,
    preposicion: false,
    sustantivo: false,
    verbo: false,
    pronombre: false,
    persona: false,
    PRON: false,
    VERB: false,
    ADP: false,
    CONJ: false,
    NOUN: false,
    DET: false,
    ADJ: false,
    X: false,
    NUM: false,
    CONJ: false,
    ADV: false,
  };

  const WIA = [
    "adjetivo",
    "adverbio",
    "preposicion",
    "sustantivo",
    "verbo",
    "pronombre",
    "persona",
  ];

  const WHIA = [
    "PRON",
    "VERB",
    "ADP",
    "NOUN",
    "DET",
    "ADJ",
    "X",
    "NUM",
    "CONJ",
    "ADV",
  ];

  const [state, setState] = useState(initialState);

  const scrapingContext = useContext(ScrapingContext);
  const { resetFieldsAll, generateCloudWords } = scrapingContext;

  const handleChange = (event) => {
    setState({ ...state, [event.target.name]: event.target.checked });
  };

  const {
    adjetivo,
    adverbio,
    preposicion,
    sustantivo,
    verbo,
    pronombre,
    persona,
    PRON,
    VERB,
    ADP,
    NOUN,
    DET,
    ADJ,
    X,
    NUM,
    CONJ,
    ADV,
  } = state;

  const error =
    [
      adjetivo,
      adverbio,
      preposicion,
      sustantivo,
      verbo,
      pronombre,
      persona,
    ].filter((v) => v).length < 2;

  const onClick = (e) => {
    if (e === "send") {
      var arr = [];

      Object.keys(state).map(function (key) {
        if (state[key]) {
          arr.push(`${key}`);
        }
      });

      generateCloudWords(arr);
    } else {
      resetFieldsAll();
      setState(initialState);
    }
  };

  return (
    <FormGroup>
      <FormControl
        required
        error={error}
        component="fieldset"
        className={classes.formControl}
      >
        <FormLabel component="legend">Pick One Or Empty To Show All</FormLabel>
        <FormGroup row>
          {IA === "IA"
            ? WHIA.map((one) => (
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={state[one]}
                      onChange={handleChange}
                      name={one}
                    />
                  }
                  label={one}
                />
              ))
            : WIA.map((one) => (
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={state[one]}
                      onChange={handleChange}
                      name={one}
                    />
                  }
                  label={one}
                />
              ))}
        </FormGroup>
      </FormControl>
      <Button variant="contained" onClick={() => onClick("reset")}>
        Reset
      </Button>
      <br />
      <Button
        variant="contained"
        color="primary"
        onClick={() => onClick("send")}
      >
        Send
      </Button>
    </FormGroup>
  );
}
