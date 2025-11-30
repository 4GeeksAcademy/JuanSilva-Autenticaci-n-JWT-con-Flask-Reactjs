const baseURL = import.meta.env.VITE_BACKEND_URL;

class UserServices {
    async request(endpoint, options = {}) {
        const url = `${baseURL}${endpoint}`;
        const config = {
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
            },
            ...options,
        };

        if (config.body && typeof config.body === "object") {
            config.body = JSON.stringify(config.body);
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Solicitud fallida");
            }

            return data;
        } catch (error) {
            throw new Error(error.message || "Error de red");
        }
    }

    async signup(userData) {
        return this.request("/api/signup", {
            method: "POST",
            body: userData,
        });
    }

    async login(credentials) {
        return this.request("/api/login", {
            method: "POST",
            body: credentials,
        });
    }

    async validateToken() {
        const token = localStorage.getItem("token");
        return this.request("/api/validate", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }

    async getPrivateData() {
        const token = localStorage.getItem("token");
        return this.request("/api/private", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }

    removeAccount() {
        console.log("Solicitud de eliminación de cuenta recibida");
    }
}

const userServices = new UserServices();
export default userServices;