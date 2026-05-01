import api from "../utils/api";
import AT from "./action-types";

//izleme listesindek' verileri almak icin api ya istek atip gelen cevaba gore reducer a haber veren thunk aksiyonu

export const getWatchlist = () => (dispatch) => {
  dispatch({ type: AT.LIST_LOADING });
  api
    .get("account/23068581/watchlist/movies")
    .then((res) =>
      dispatch({ type: AT.LIST_SUCCESS, payload: res.data.results }),
    )
    .catch((err) => dispatch({ type: AT.LIST_ERROR, payload: err.message }));
};

// film izleme listesinde yoksa eklemek icin varsa kaldirmak icin api ye istek atip gelen cevaba gore reducer a haber veren thunk aksiyonu
export const toggleWatchlist = (movie, isAdd) => (dispatch) => {
  // api a gonderilecek cevabi hazirla
  const body = { media_type: "movie", media_id: movie.id, watchlist: isAdd };

  api.post("account/23068581/watchlist", body).then(() => {
    //ekleme/cikarma durumuna gore reducer a haber ver
    isAdd
      ? dispatch({ type: AT.ADD_TO_LIST, payload: movie })
      : dispatch({ type: AT.REMOVE_FROM_LIST, payload: movie.id });
  });
};
