import React, { useReducer } from "react";
import axios from "axios";
import ScrapingContext from "./scrapingContext";
import scrapingReducer from "./scrapingReducer";
import setAuthToken from "../../utils/setAuthToken";
import {
  SCRAPING_FAIL,
  SCRAPING_URL,
  CLEAR_ERRORS,
  SCRAPING_TEXT,
  SCRAPING_RESET,
  SCRAPING_SAVE_WORDS,
  SCRAPING_DATA_NEW,
  SCRAPING_SAVE_DATAM,
  SCRAPING_SAVE_WORDSCLOUD,
  SCRAPING_LOAD,
} from "../types";

const ScrapingState = (props) => {
  const initialState = {
    data: [],
    dataM: [],
    arr: [],
    cloudWords: [],
    load: false,
    text: "",
    err: "",
  };

  const [state, dispatch] = useReducer(scrapingReducer, initialState);

  // Load User
  const sendUrl = async (formData) => {
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (localStorage.token) {
      setAuthToken(localStorage.token);
    }

    dispatch({
      type: SCRAPING_LOAD,
      payload: true,
    });

    try {
      const res = await axios.post("/api/scraping", formData, config);

      const filteredArr = res.data.data.reduce((acc, current) => {
        const x = acc.find((item) => item.word === current.word);
        if (!x) {
          return acc.concat([current]);
        } else {
          return acc;
        }
      }, []);

      dispatch({
        type: SCRAPING_LOAD,
        payload: false,
      });

      dispatch({
        type: SCRAPING_SAVE_DATAM,
        payload: res.data.data,
      });
      dispatch({
        type: SCRAPING_URL,
        payload: filteredArr,
      });
      dispatch({
        type: SCRAPING_TEXT,
        payload: res.data.text,
      });
    } catch (err) {
      dispatch({ type: SCRAPING_FAIL });
    }
  };

  // Load User
  const sendUrlIA = async (formData) => {
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (localStorage.token) {
      setAuthToken(localStorage.token);
    }

    dispatch({
      type: SCRAPING_LOAD,
      payload: true,
    });

    try {
      const res = await axios.post("/api/scraping/ia", formData, config);

      const filteredArr = res.data.data.reduce((acc, current) => {
        const x = acc.find((item) => item.word === current.word);
        if (!x) {
          return acc.concat([current]);
        } else {
          return acc;
        }
      }, []);

      dispatch({
        type: SCRAPING_LOAD,
        payload: false,
      });

      dispatch({
        type: SCRAPING_SAVE_DATAM,
        payload: res.data.data,
      });
      dispatch({
        type: SCRAPING_URL,
        payload: filteredArr,
      });
      dispatch({
        type: SCRAPING_TEXT,
        payload: res.data.text,
      });
    } catch (err) {
      dispatch({ type: SCRAPING_FAIL });
    }
  };

  // Clear Errors
  const clearErrors = () => dispatch({ type: CLEAR_ERRORS });

  //Reset Fields All
  const resetFieldsAll = () => dispatch({ type: SCRAPING_RESET });

  //word return data
  const contains = (arr, search) => {
    var flag = true;
    for (let i = 0; i < search.length; i++) {
      if (!arr.includes(search[i])) {
        flag = false;
      }
    }
    return flag;
  };

  //Generate CLOUD WORDS
  const generateCloudWords = (datas) => {
    var arr = [];
    var result = [];

    const { data, dataM } = state;

    data.map((it) => {
      if (contains(it.token, datas)) {
        arr.push(it);
      }
    });

    arr.map((it) => {
      if (dataM.filter((x) => x.word === it.word).length > 0) {
        result.push({
          value: dataM.filter((x) => x.word === it.word).length,
          text: it.word,
        });
      }
    });

    dispatch({ type: SCRAPING_SAVE_WORDS, payload: arr });

    dispatch({ type: SCRAPING_SAVE_WORDSCLOUD, payload: result });
  };

  const updateDataFields = (arr) => {
    dispatch({ type: SCRAPING_DATA_NEW, payload: arr });
  };

  return (
    <ScrapingContext.Provider
      value={{
        data: state.data,
        error: state.err,
        text: state.text,
        dataM: state.dataM,
        cloudWords: state.cloudWords,
        load: state.load,
        sendUrl,
        clearErrors,
        resetFieldsAll,
        generateCloudWords,
        updateDataFields,
        sendUrlIA,
      }}
    >
      {props.children}
    </ScrapingContext.Provider>
  );
};

export default ScrapingState;
