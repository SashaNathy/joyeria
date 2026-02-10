const HATEOAS = (joyas = []) => {
  const results = joyas.map((j) => ({
    name: j.nombre,
    href: `/joyas/joya/${j.id}`,
  }));

  const stockTotal = joyas.reduce((acc, j) => acc + Number(j.stock || 0), 0);

  return {
    totalJoyas: joyas.length,
    stockTotal,
    results,
  };
};

export default HATEOAS;
