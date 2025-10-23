export const setToken = (token: string) => localStorage.setItem("token", token);
export const getToken = (): string | null => localStorage.getItem("token");
export const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
};
