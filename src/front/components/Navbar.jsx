import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const Navbar = () => {

	const { store, dispatch } = useGlobalReducer();
	const navigate = useNavigate();

	const handleLogout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		dispatch({ type: "logout" });
		navigate("/login");
	};

	return (
		<nav style={{
			backgroundColor: "#99E8B0",
			padding: "1rem 2rem",
			boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
		}}>
			<div style={{
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center",
				maxWidth: "1200px",
				margin: "0 auto"
			}}>
				<Link to="/" style={{
					textDecoration: "none",
					color: "#333",
					fontSize: "1.5rem",
					fontWeight: "bold"
				}}>
					Inicio
				</Link>

				<div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
					{store.user ? (
						<>
							<span>Bienvenido, {store.user.email}</span>
							<Link to="/private" style={{
								textDecoration: "none",
								color: "#333",
								padding: "0.5rem 1rem",
								borderRadius: "5px",
								backgroundColor: "white"
							}}>
								Área Privada
							</Link>
							<button
								onClick={handleLogout}
								style={{
									padding: "0.5rem 1rem",
									backgroundColor: "#ff6b6b",
									color: "white",
									border: "none",
									borderRadius: "5px",
									cursor: "pointer"
								}}
							>
								Cerrar Sesión
							</button>
						</>
					) : (
						<>
							<Link to="/login" style={{
								textDecoration: "none",
								color: "#333",
								padding: "0.5rem 1rem",
								borderRadius: "5px",
								backgroundColor: "white"
							}}>
								Iniciar Sesión
							</Link>
							<Link to="/signup" style={{
								textDecoration: "none",
								color: "white",
								padding: "0.5rem 1rem",
								borderRadius: "5px",
								backgroundColor: "#4CAF50"
							}}>
								Registrarse
							</Link>
						</>
					)}
				</div>
			</div>
		</nav>
	);
};