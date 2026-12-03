import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const router = require("react-router-dom");

export const {
  BrowserRouter,
  Link,
  MemoryRouter,
  Route,
  Routes,
  useLocation,
} = router;
