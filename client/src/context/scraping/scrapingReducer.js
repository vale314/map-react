import {
  SCRAPING_URL,
  SCRAPING_FAIL,
  CLEAR_ERRORS,
  SCRAPING_TEXT,
  SCRAPING_RESET,
  SCRAPING_SAVE_WORDS,
  SCRAPING_DATA_NEW,
  SCRAPING_SAVE_DATAM,
  SCRAPING_SAVE_WORDSCLOUD,
  SCRAPING_LOAD,
  SCRAPING_LOAD_FILE,
} from "../types";

export default (state, action) => {
  switch (action.type) {
    case SCRAPING_TEXT:
      return {
        ...state,
        text: action.payload,
        err: "",
      };
    case SCRAPING_LOAD_FILE:
      return {
        ...state,
        dataArray: action.payload,
      };
    case SCRAPING_RESET:
      return {
        data: [],
        dataM: [],
        arr: [],
        cloudWords: [],
        text: "",
        err: "",
      };
    case SCRAPING_URL:
      return {
        ...state,
        data: action.payload,
        err: "",
      };
    case SCRAPING_FAIL:
      return {
        ...state,
        data: [],
        text: "",
        err: action.payload,
      };
    case SCRAPING_SAVE_WORDS:
      return {
        ...state,
        arr: action.payload,
      };
    case SCRAPING_DATA_NEW:
      return {
        ...state,
        data: action.payload,
      };
    case SCRAPING_SAVE_DATAM:
      return {
        ...state,
        dataM: action.payload,
      };
    case SCRAPING_SAVE_WORDSCLOUD:
      return {
        ...state,
        cloudWords: action.payload,
      };
    case SCRAPING_LOAD:
      return {
        ...state,
        load: action.payload,
      };
    case CLEAR_ERRORS:
      return {
        ...state,
        err: "",
      };
    default:
      return state;
  }
};
