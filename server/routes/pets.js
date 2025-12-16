const express = require("express");
const auth = require("../middleware/auth");
const { Pet } = require("../models");
const router = express.Router();

/**
 * @swagger
 * /pets:
 *   get:
 *     summary: Get user's pets
 */
router.get("/", auth, async (req, res) => {
  const pets = await Pet.findAll({ where: { userId: req.user.id } });
  res.json(pets);
});

/**
 * @swagger
 * /pets:
 *   post:
 *     summary: Create a pet
 */
router.post("/", auth, async (req, res) => {
  const { name, type, breed, notes } = req.body;
  const pet = await Pet.create({ name, type, breed, notes, userId: req.user.id });
  res.status(201).json(pet);
});

/**
 * @swagger
 * /pets/{id}:
 *   get:
 *     summary: Get a single pet
 */
router.get("/:id", auth, async (req, res) => {
  const pet = await Pet.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!pet) return res.status(404).json({ message: "Not found" });
  res.json(pet);
});

/**
 * @swagger
 * /pets/{id}:
 *   put:
 *     summary: Update a pet
 */
router.put("/:id", auth, async (req, res) => {
  const pet = await Pet.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!pet) return res.status(404).json({ message: "Not found" });
  await pet.update(req.body);
  res.json(pet);
});

/**
 * @swagger
 * /pets/{id}:
 *   delete:
 *     summary: Delete a pet
 */
router.delete("/:id", auth, async (req, res) => {
  const pet = await Pet.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!pet) return res.status(404).json({ message: "Not found" });
  await pet.destroy();
  res.json({ message: "Deleted" });
});

module.exports = router;