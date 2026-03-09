const path = require("node:path");
const { readFileCustom, writeFileCustom } = require("../helpers/fs");

const CLASSES_PATH = path.join(process.cwd(), "data", "classes.json");
const STUDENTS_PATH = path.join(process.cwd(), "data", "students.json");

exports.getAllClasses = (req, res) => {
  const data = readFileCustom(CLASSES_PATH);

  res.send({
    success: true,
    data,
  });
};

exports.getClassWithStudents = (req, res) => {
  const { id: classId } = req.params;

  const data = readFileCustom(CLASSES_PATH);

  const foundedClass = data.find((el) => el.id == classId);

  if (!foundedClass) {
    return res.status(404).send({
      success: false,
      message: "Topilmadi",
    });
  }

  const students = readFileCustom(STUDENTS_PATH);

  const classStudents = students.filter((st) => st.class_id == classId);

  res.send({
    success: true,
    data: {
      ...foundedClass,
      students: classStudents,
    },
  });
};

exports.createClass = (req, res) => {
  const { name, floor, size } = req.body;

  const data = readFileCustom(CLASSES_PATH);

  const lastAddedClass = data.sort((a, b) => a.id - b.id)?.at(-1);

  const newClass = {
    id: (lastAddedClass?.id || 0) + 1,
    name,
    floor,
    size,
  };

  data.push(newClass);

  writeFileCustom(CLASSES_PATH, data);

  res.send({
    success: true,
    message: "created",
  });
};

exports.deleteClass = (req, res) => {
  const { id } = req.params;

  const data = readFileCustom(CLASSES_PATH);

  const foundedIndex = data.findIndex((el) => el.id == id);

  if (foundedIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Topilmadi",
    });
  }

  data.splice(foundedIndex, 1);

  writeFileCustom(CLASSES_PATH, data);

  res.send({
    success: true,
    message: "O'chirildi",
  });
};
