import { Router } from "express";
import reportMiddleware from "../middlewares/report.middleware.js";
import {
  getData,
  getDataByFilters,
  getJoya,
} from "../controllers/jewelry.controller.js";

const router = Router();

router.use(reportMiddleware);

router.get("/joyas", getData);
router.get("/joyas/filtros", getDataByFilters);
router.get("/joyas/joya/:id", getJoya); // opcional, pero lo pide HATEOAS

export default router;
