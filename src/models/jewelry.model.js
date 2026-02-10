import { query } from "../../database/db";
import format from "pg-format";

const queryData = async (limit = 5, page = 1, orderBy = "id_ASC") => {
  const fieldsOk = ["id", "nombre", "categoria", "metal", "precio", "stock"];
  const directionsOk = ["ASC", "DESC"];

  const [campo, direccion] = String(orderBy).split("_");

  if (!fieldsOk.includes(campo)) {
    throw new Error("Campo de orden inválido");
  }
  if (!directionsOk.includes(direccion)) {
    throw new Error("Dirección de orden inválida");
  }

  const offSet = Math.max(0, (page - 1) * limit);

  const sql = format(
    "SELECT id, nombre, categoria, metal, precio, stock FROM inventario ORDER BY %I %s LIMIT $1 OFFSET $2",
    campo,
    direccion,
  );

  const { rows } = await query(sql, [limit, offSet]);
  return rows;
};

const queryDataFilters = async ({
  precio_min,
  precio_max,
  categoria,
  metal,
}) => {
  const filtros = [];
  const values = [];
  let idx = 1;

  if (Number.isFinite(precio_min)) {
    filtros.push(`precio >= $${idx}`);
    values.push(precio_min);
    idx++;
  }
  if (Number.isFinite(precio_max)) {
    filtros.push(`precio <= $${idx}`);
    values.push(precio_max);
    idx++;
  }
  if (categoria) {
    filtros.push(`categoria = $${idx}`);
    values.push(categoria);
    idx++;
  }
  if (metal) {
    filtros.push(`metal = $${idx}`);
    values.push(metal);
    idx++;
  }

  const where = filtros.length ? `WHERE ${filtros.join(" AND ")}` : "";
  const sql = `SELECT id, nombre, categoria, metal, precio, stock FROM inventario ${where};`;

  const { rows } = await query(sql, values);
  return rows;
};

const queryJoyaById = async (id) => {
  const sql =
    "SELECT id, nombre, categoria, metal, precio, stock FROM inventario WHERE id = $1";
  const { rows } = await query(sql, [id]);
  return rows[0];
};

export { queryData, queryDataFilters, queryJoyaById };
