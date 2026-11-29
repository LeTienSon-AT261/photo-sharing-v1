import React, { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setUser(null);
    setError(null);
    fetchModel("/user/" + userId)
      .then((data) => setUser(data))
      .catch((err) => setError(err.message));
  }, [userId]);

  if (error) {
    return <Typography color="error">Cannot load user: {error}</Typography>;
  }
  if (!user) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <div>
      <Typography variant="h5">
        Full Name: {user.first_name} {user.last_name}
      </Typography>
      <Typography variant="body1">Location: {user.location}</Typography>
      <Typography variant="body1">Occupation: {user.occupation}</Typography>
      <Typography variant="body1">Description: {user.description}</Typography>
      <Typography variant="body1">
        <Link to={"/photos/" + user._id}>
          View Photos of {user.first_name} {user.last_name}
        </Link>
      </Typography>
    </div>
  );
}

export default UserDetail;
