import { DataTypes } from "sequelize";
import sequelize from "../services/db.js";

const JobCard = sequelize.define("JobCard", {
  clientName: DataTypes.STRING,
  companyName: DataTypes.STRING,
  position: DataTypes.STRING,
  jobDescription: DataTypes.TEXT,
  jobLink: DataTypes.STRING,
  status: {
    type: DataTypes.STRING,
    defaultValue: "Pending Optimization",
  },
  optimizedOn: DataTypes.DATE,
  baseResume: DataTypes.TEXT,
  optimizedResume: DataTypes.TEXT,
  changes: DataTypes.TEXT,
});

export default JobCard;
