
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export const getData = async (endpoint) => {
  const response = await fetch(`${BASE_URL}/${endpoint}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${endpoint}`);
  }

  return response.json();
};

export const createData = async (endpoint, data) => {
  const response = await fetch(`${BASE_URL}/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error("Failed to create record");
  }

  return response.json();
};

export const updateData = async (endpoint, id, data) => {
  const response = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error("Failed to update record");
  }

  return response.json();
};

export const replaceData = async (endpoint, id, data) => {
  const response = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error("Failed to replace record");
  }

  return response.json();
};

export const deleteData = async (endpoint, id) => {
  const response = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Failed to delete record");
  }

  return true;
};

// Convenient functions for retrieving school information

export const getProgrammes = () => getData("programmes");

export const getTeachers = () => getData("teachers");

export const getApplications = () => getData("applications");

export const getAnnouncements = () => getData("announcements");

export const getEvents = () => getData("events");
