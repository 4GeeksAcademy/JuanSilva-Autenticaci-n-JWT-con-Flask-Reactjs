import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import userServices from "../services/userServices";

export const Private = () => {
    const [loading, setLoading] = useState(true);
    const [privateData, setPrivateData] = useState(null);
    const navigate = useNavigate();
    const { store, dispatch } = useGlobalReducer();

    useEffect(() => {
        const validateAccess = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const data = await userServices.getPrivateData();
                setPrivateData(data);
                setLoading(false);
            } catch (error) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            }
        };

        validateAccess();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        dispatch({ type: "logout" });
        navigate("/login");
    };

    if (loading) {
        return (
            <div style={{
                minHeight: "100vh",
                backgroundColor: "#fefae0",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}>
                <div style={{
                    backgroundColor: "#99E8B0",
                    padding: "40px",
                    borderRadius: "10px",
                    textAlign: "center"
                }}>
                    <h2>Cargando...</h2>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: "100vh",
            backgroundColor: "#fefae0",
            padding: "20px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}>
            <div style={{
                backgroundColor: "#99E8B0",
                padding: "40px",
                borderRadius: "10px",
                maxWidth: "600px",
                width: "100%",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                textAlign: "center"
            }}>
                <h2 style={{
                    marginBottom: "30px",
                    color: "#2e7d32",
                    fontSize: "2rem"
                }}>
                    ¡Esta es tu área privada!
                </h2>

                {privateData && (
                    <div>
                        <p style={{
                            fontSize: "1.2rem",
                            marginBottom: "20px",
                            color: "#333"
                        }}>
                            <strong>Bienvenido a tu dashboard personal</strong>
                        </p>

                        {privateData.user && (
                            <div style={{
                                backgroundColor: "white",
                                padding: "25px",
                                borderRadius: "8px",
                                margin: "25px 0",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                            }}>
                                <h3 style={{ color: "#4CAF50", marginBottom: "15px" }}>
                                    Información del Usuario
                                </h3>
                                <div style={{ textAlign: "left", display: "inline-block" }}>
                                    <p style={{ margin: "10px 0" }}>
                                        <strong>Email:</strong> {privateData.user.email}
                                    </p>
                                    <p style={{ margin: "10px 0" }}>
                                        <strong>ID de Usuario:</strong> {privateData.user.id}
                                    </p>
                                    <p style={{ margin: "10px 0" }}>
                                        <strong>Estado:</strong>
                                        <span style={{
                                            color: privateData.user.is_active ? "#4CAF50" : "#f44336",
                                            fontWeight: "bold"
                                        }}>
                                            {privateData.user.is_active ? " Activo" : " Inactivo"}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        )}

                        <div style={{
                            backgroundColor: "#e8f5e9",
                            padding: "15px",
                            borderRadius: "5px",
                            margin: "20px 0"
                        }}>
                            <p style={{
                                color: "#7eb881ff",
                                fontStyle: "italic",
                                margin: 0
                            }}>
                                "Has accedido con éxito al contenido exclusivo para usuarios registrados."
                            </p>
                        </div>
                    </div>
                )}

                <div style={{ marginTop: "30px" }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            padding: "12px 30px",
                            backgroundColor: "#ff6b6b",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                            fontSize: "16px",
                            fontWeight: "bold",
                            transition: "background-color 0.3s"
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = "#ff5252"}
                        onMouseOut={(e) => e.target.style.backgroundColor = "#ff6b6b"}
                    >
                        Cerrar Sesión
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Private;