import {
  queryData,
  queryDataFilters,
  queryJoyaById,
} from "../models/jewelry.model";
import HATEOAS from "../utils/HATEOAS";

const getData = async (req, res) => {
  try {
    let { limits, page, order_by } = req.query;

    let limit = parseInt(limits, 10);
    let pageNum = parseInt(page, 10);

    if (Number.isNaN(limit) || limit <= 0) limit = 5;
    if (Number.isNaN(pageNum) || pageNum <= 0) pageNum = 1;

    const orderBy = order_by || "id_ASC";

    const joyas = await queryData(limit, pageNum, orderBy);
    const hateoas = HATEOAS(joyas);

    return res.json(hateoas);
  } catch (error) {
    
    if (
      String(error.message).toLowerCase().includes("orden") ||
      String(error.message).toLowerCase().includes("campo") ||
      String(error.message).toLowerCase().includes("dirección")
    ) {
      return res.status(400).json({ error: error.message });
    }

    console.error(error.message);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};

const getDataByFilters = async (req, res) => {
  try {
    const { precio_min, precio_max, categoria, metal } = req.query;

    const pmin =
      precio_min !== undefined ? parseInt(precio_min, 10) : undefined;
    const pmax =
      precio_max !== undefined ? parseInt(precio_max, 10) : undefined;

    const filtros = {
      precio_min: Number.isNaN(pmin) ? undefined : pmin,
      precio_max: Number.isNaN(pmax) ? undefined : pmax,
      categoria: categoria ? String(categoria) : undefined,
      metal: metal ? String(metal) : undefined,
    };

    const joyas = await queryDataFilters(filtros);
    return res.json(joyas);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};


const getJoya = async (req, res) => {
  try {
    const { id } = req.params;
    const joya = await queryJoyaById(id);

    if (!joya) return res.status(404).json({ error: "Joya no encontrada" });
    return res.json(joya);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};

export { getData, getDataByFilters, getJoya };
