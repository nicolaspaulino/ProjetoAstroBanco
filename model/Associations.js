import Tipo from "./Tipo.js";
import Planeta from "./Planeta.js";
import Estrela from "./Estrela.js";
import Galaxia from "./Galaxia.js";
import Sist from "./SistPlaneta.js";
import Lua from "./Lua.js";


Tipo.hasMany(Planeta, { foreignKey: "Tipo_id" });
Planeta.belongsTo(Tipo, { foreignKey: "Tipo_id" });

Tipo.hasMany(Estrela, { foreignKey: "Tipo_id" });
Estrela.belongsTo(Tipo, { foreignKey: "Tipo_id" });

Tipo.hasMany(Galaxia, { foreignKey: "Tipo_id" });
Galaxia.belongsTo(Tipo, { foreignKey: "Tipo_id" });

Tipo.hasMany(Sist, { foreignKey: "Tipo_id" });
Sist.belongsTo(Tipo, { foreignKey: "Tipo_id" });

Tipo.hasMany(Lua, { foreignKey: "Tipo_id" });
Lua.belongsTo(Tipo, { foreignKey: "Tipo_id" });

//---------------------------------------------------------------

Planeta.belongsTo(Sist, { foreignKey: "Sist_planetario_id" });
Sist.hasMany(Planeta, { foreignKey: "Sist_planetario_id" });

Planeta.hasMany(Lua, { foreignKey: "Planeta_id" });
Lua.belongsTo(Planeta, { foreignKey: "Planeta_id" });

//---------------------------------------------------------------

Estrela.belongsTo(Sist, { foreignKey: "Sist_planetario_id" });
Sist.hasMany(Estrela, { foreignKey: "Sist_planetario_id" });

//---------------------------------------------------------------

Sist.belongsTo(Galaxia, { foreignKey: "Galaxia_id" });
Galaxia.hasMany(Sist, { foreignKey: "Galaxia_id" });
