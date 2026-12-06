import express from "express";
import {
  getEmployees,
  getRandomEmployee,
  getEmployee,
  addEmployee,
} from "#db/employees";

const router = express.Router();

router.get("/", (req, res) => {
  const employees = getEmployees();
  res.send(employees);
});

router.post("/", (req, res) => {
  if (!req.body || typeof req.body.name !== "string" || !req.body.name.trim()) {
    return res.status(400).send("Name is required.");
  }

  const newEmployee = addEmployee(req.body.name.trim());
  res.status(201).send(newEmployee);
});

router.get("/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const employee = getEmployee(+id);

  if (!employee) {
    return res.status(404).send(`Employee #${id} not found.`);
  }

  res.send(employee);
});

export default router;
