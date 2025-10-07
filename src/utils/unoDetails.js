import {
  GET_USER_DETAILS,
  GET_SUB_GROUPS,
  GET_MY_GROUP_USERS,
  GET_GROUP_DETAILS,
  GET_GROUP_SUB_GROUPS,
  GET_GROUP_HEIRARCY_USER,
} from "../endPoints/apiEndPoint.js";
import ENV from "../../env.js";
import axios from "axios";

export const getUserDetailFromUno = async ({ id, token }) => {
  try {
    let user = await (
      await axios.get(`${ENV.UNO_URL}${GET_USER_DETAILS}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
    )?.data?.data;
    return user;
  } catch (error) {
    console.log(error);
    throw new Error("Error while fetching from UNO");
  }
};

export const getSubGroupsFromUno = async ({ id, token, limit, page, querySearch = "" }) => {
  try {
    const params = {};
    if (querySearch) params.search = querySearch;
    if (page) params.page = page;
    if (limit) params.limit = limit;
    let groupData = await (
      await axios.get(`${ENV.UNO_URL}${GET_SUB_GROUPS}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        params: params,
      })
    )?.data?.data?.children;
    groupData = flattenGroups(groupData);
    return groupData || [];
  } catch (error) {
    throw new Error("error in fetching from UNO");
  }
};

export const getGroupsSubGroupsFromUno = async ({ id, token, limit, page, querySearch = "" }) => {
  try {
    const params = {};
    if (querySearch) params.search = querySearch;
    if (page) params.page = page;
    if (limit) params.limit = limit;
    let groupData = await (
      await axios.get(`${ENV.UNO_URL}${GET_GROUP_SUB_GROUPS}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        params: params,
      })
    )?.data?.data;
    return groupData;
  } catch (error) {
    throw new Error("error in fetching from UNO");
  }
};

export const getMyGroupDetailFromUno = async ({ id, token }) => {
  try {
    let groupDetail = await (
      await axios.get(`${ENV.UNO_URL}${GET_GROUP_DETAILS}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
    )?.data?.data;
    if (!groupDetail) throw error("group not found");
    return groupDetail;
  } catch (error) {
    console.log(error.message);
    throw Error("error in fetching from UNO");
  }
};

export const getMyGroupUsersFromUno = async ({ id, token, limit = 25, page = 1, querySearch = "" }) => {
  try {
    const params = {};
    if (querySearch) params.search = querySearch;
    if (page) params.page = page;
    if (limit) params.limit = limit;
    let totalUsers = await (
      await axios.get(`${ENV.UNO_URL}${GET_MY_GROUP_USERS}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        params: params,
      })
    )?.data?.data;
    if (!totalUsers) throw new Error("Group Not found");
    return totalUsers;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getGroupChildrens = async ({ groupId, token }) => {
  try {
    var { data } = await axios.get(`${ENV.UNO_URL}/api/user/group/list/${groupId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

function flattenGroups(groups) {
  let flatList = [];

  function traverse(groupList) {
    for (const group of groupList) {
      flatList.push({
        id: group.id,
        name: group.name,
        avatar: group.avatar,
      });

      if (group.children && group.children.length > 0) {
        traverse(group.children);
      }
    }
  }

  traverse(groups);
  return flatList;
}

export const getGroupUsersInHierarchy = async ({ id, token }) => {
  try {
    var { data } = await axios.get(`${ENV.UNO_URL}${GET_GROUP_HEIRARCY_USER}/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};
