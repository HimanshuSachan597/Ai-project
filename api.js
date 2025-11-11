

import axios from "axios";

const API_BASE = process.env.REACT_APP_API_URL || "http://127.0.0.1:8000/api";

export async function askGemini(question) {  // send user request of the backend
  return axios.post(`${API_BASE}/ask-gemini/`, { question });
}

export async function createSubnode(parent_id, selected_text) {
  return axios.post(`${API_BASE}/create-subnode/`, {
    parent_id,
    selected_text,
  });
}

export async function getNodes() {
  return axios.get(`${API_BASE}/nodes/`);
}

export async function getEdges() {
  return axios.get(`${API_BASE}/edges/`);
}

export async function getMessages() {
  return axios.get(`${API_BASE}/messages/?ordering=created_at`);
}

export async function postMessage(role, text, nodeId=null) {
  return axios.post(`${API_BASE}/messages/`, {
    role, text, node: nodeId
  });
}
