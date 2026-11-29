import React, { useEffect, useState } from "react";
import { List, Typography, ListItem, Divider } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";
import formatDate from "../../lib/formatDate";

/**
 * Define UserPhotos, a React component of Project 4.
 */

const imageFiles = require.context(
  "../../images",
  false,
  /\.(png|jpe?g|gif|webp)$/i
);

function getPhotoImage(fileName) {
  try {
    const image = imageFiles("./" + fileName);
    return image.default || image;
  } catch (error) {
    console.error("Not found photo:", fileName);
    return "";
  }
}

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setPhotos(null);
    setError(null);
    fetchModel("/photosOfUser/" + userId)
      .then((data) => setPhotos(data))
      .catch((err) => setError(err.message));
  }, [userId]);

  if (error) {
    return <Typography color="error">Cannot load photos: {error}</Typography>;
  }
  if (!photos) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <div>
      {photos.map((photo) => (
        <div key={photo._id}>
          <List>
            <ListItem>
              <div>
                <img
                  src={getPhotoImage(photo.file_name)}
                  alt={photo.file_name}
                  style={{ maxWidth: "100%", height: "auto" }}
                />

                <Typography>Posted: {formatDate(photo.date_time)}</Typography>

                <Typography variant="h6">Comments</Typography>

                {photo.comments.length === 0 && (
                  <Typography variant="body2">No comments yet.</Typography>
                )}

                {photo.comments.map((comment) => (
                  <div key={comment._id}>
                    <Typography variant="body2">
                      {formatDate(comment.date_time)}
                    </Typography>
                    <Typography>
                      {comment.user ? (
                        <Link to={"/users/" + comment.user._id}>
                          {comment.user.first_name} {comment.user.last_name}
                        </Link>
                      ) : (
                        "Unknown user"
                      )}
                    </Typography>
                    <Typography>{comment.comment}</Typography>
                    <Divider />
                  </div>
                ))}
              </div>
            </ListItem>
          </List>
          <Divider />
        </div>
      ))}
    </div>
  );
}

export default UserPhotos;
