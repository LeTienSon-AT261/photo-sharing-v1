import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { matchPath, useLocation } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

const MY_NAME = "Lê Tiến Sơn  - B23DCAT26";

function TopBar() {
  const { pathname } = useLocation();
  const [context, setContext] = useState("");

  useEffect(() => {
    const detail = matchPath("/users/:userId", pathname);
    const photos = matchPath("/photos/:userId", pathname);
    const match = detail || photos;

    if (!match) {
      setContext("");
      return;
    }

    let cancelled = false;
    fetchModel("/user/" + match.params.userId)
      .then((user) => {
        if (cancelled) return;
        const name = user.first_name + " " + user.last_name;
        setContext(photos ? "Photos of " + name : name);
      })
      .catch(() => !cancelled && setContext(""));

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h5" color="inherit">
          {MY_NAME}
        </Typography>
        <Typography variant="h6" color="inherit">
          {context}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
