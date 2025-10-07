import moment from "moment";

export const getDateRange = ({ range }) => {
  if (range == "all") {
    return null;
  } else if (range == "week") {
    return moment().subtract(7, "days").format("YYYY-MM-DD HH:mm:ss.SSS");
  } else if (range == "month") {
    return moment().subtract(1, "months").format("YYYY-MM-DD HH:mm:ss.SSS");
  } else if (range == "half-year") {
    return moment().subtract(6, "months").format("YYYY-MM-DD HH:mm:ss.SSS");
  } else if (range == "year") {
    return moment().subtract(1, "years").format("YYYY-MM-DD HH:mm:ss.SSS");
  }
  return null;
};
