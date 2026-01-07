import PropTypes from "prop-types";

import { useUser } from "../features/authentication/useUser";
import Spinner from "./Spinner";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const FullPage = styled.div`
  height: 100dvh;
  background-color: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
`;

ProtectedRoute.propTypes = { children: PropTypes.node };

function ProtectedRoute({ children }) {
  const navigate = useNavigate();

  // 1. Load the autheticaed user
  const { isAuthenticated, isLoading } = useUser();

  // 2. If there is NO authenticated user, redirect to login page
  useEffect(() => {
    console.log("isLoading", isLoading);
    console.log("isAuthenticated", isAuthenticated);
    if (!isAuthenticated && !isLoading) navigate("/login");
  }, [isAuthenticated, isLoading, navigate]);

  // 3. While loading, show a spinner
  if (isLoading)
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );

  // 4. If there is a user, render the app
  if (isAuthenticated) return children;
}

export default ProtectedRoute;
