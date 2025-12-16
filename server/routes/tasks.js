const express = require("express");
const auth = require("../middleware/auth");
const { Task, Pet } = require("../models");
const router = express.Router();

/**
 * Tasks are CRUD for pet care tasks (demonstrates GET/POST/PUT/DELETE)
 */

/**
 * /tasks?petId=#
 */
router.get("/", auth, async (req, res) => {
  const where = {};
  if (req.query.petId) where.petId = req.query.petId;
  const tasks = await Task.findAll({ where });
  res.json(tasks);
});

router.post("/", auth, async (req, res) => {
  const { title, dueDate, petId } = req.body;
  // basic ownership check: ensure pet belongs to user
  const pet = await Pet.findByPk(petId);
  if (!pet) return res.status(400).json({ message: "Invalid petId" });
  if (pet.userId !== req.user.id) return res.status(403).json({ message: "Not allowed" });
  const task = await Task.create({ title, dueDate, petId });
  res.status(201).json(task);
});

router.put("/:id", auth, async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ message: "Not found" });
  // ensure ownership via pet
  const pet = await Pet.findByPk(task.petId);
  if (pet.userId !== req.user.id) return res.status(403).json({ message: "Not allowed" });
  await task.update(req.body);
  res.json(task);
});

router.delete("/:id", auth, async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ message: "Not found" });
  const pet = await Pet.findByPk(task.petId);
  if (pet.userId !== req.user.id) return res.status(403).json({ message: "Not allowed" });
  await task.destroy();
  res.json({ message: "Deleted" });
});

module.exports = router;