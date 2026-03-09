const path = require("node:path");
const { readFileCustom, writeFileCustom } = require("../helpers/fs");

const STUDENTS_PATH = path.join(process.cwd(), "data", "students.json");

exports.getAllStudents = (req, res) => {
  const data = readFileCustom(STUDENTS_PATH);

  res.send({
    success: true,
    data,
  });
};

exports.createStudent = (req, res) => {
  const { name, age, class_id } = req.body;

  const data = readFileCustom(STUDENTS_PATH);

  const lastAddedStudent = data.sort((a, b) => a.id - b.id)?.at(-1);

  const newStudent = {
    id: (lastAddedStudent?.id || 0) + 1,
    name,
    age,
    class_id,
  };

  data.push(newStudent);

  writeFileCustom(STUDENTS_PATH, data);

  res.send({
    success: true,
    message: "created",
  });
};

exports.deleteStudent = (req, res) => {
  const { id } = req.params;

  const data = readFileCustom(STUDENTS_PATH);

  const foundedIndex = data.findIndex((el) => el.id == id);

  if (foundedIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Topilmadi",
    });
  }

  data.splice(foundedIndex, 1);

  writeFileCustom(STUDENTS_PATH, data);

  res.send({
    success: true,
    message: "O'chirildi",
  });
};
