import { getAllBaseModelList, getAllModelList, getModleDetails } from "../utils/model.js";

export const fetchBaseModelList = async (req, res) => {
  try {
    const models = await getAllBaseModelList();
    return res.status(200).json({ status: true, data: models });
  } catch (error) {
    return res.status(422).json({ status: false, message: error.message });
  }
};

export const fetchModelList = async (req, res) => {
  try {
    const { userUUID, groupId } = req;
    const models = await getAllModelList({ userUUID, groupId });
    return res.status(200).json({ status: true, data: models });
  } catch (error) {
    return res.status(422).json({ status: false, message: error.message });
  }
};

export const fetchModelDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const modelDetails = await getModleDetails({ uuid: id });
    return res.status(200).json({ status: true, data: modelDetails });
  } catch (error) {
    return res.status(422).json({ status: false, message: error.message });
  }
};
