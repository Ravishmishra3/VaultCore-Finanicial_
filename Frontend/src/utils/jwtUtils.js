export const getToken = () => localStorage.getItem("jwt_token");

export const setToken = (token) => {
  localStorage.setItem("jwt_token", token);
};

export const clearToken = () => {
  localStorage.removeItem("jwt_token");
};

// Remove JWT (LOGOUT)
export const removeToken = () => {
  localStorage.removeItem("jwt_token");
};

 // Check login status
export const isLoggedIn = () => {
  return !!localStorage.getItem("jwt_token");
};


// ✅ NEW: Get username from JWT (ADMIN / USER)
export const getUsernameFromToken = () => {
  const token = localStorage.getItem("jwt_token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.sub; // username
  } catch (err) {
    console.error("Invalid JWT");
    return null;
  }
};