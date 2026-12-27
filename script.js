const students = [
  {
    id: 1,
    name: "Minh Anh",
    className: "A1",
    scores: { html: 9.5, js: 8, react: 8.5 },
  },
  {
    id: 2,
    name: "Bảo Châu",
    className: "A1",
    scores: { html: 7, js: 6.5, react: 7.5 },
  },
  {
    id: 3,
    name: "Gia Huy",
    className: "A1",
    scores: { html: 5, js: 4.5, react: 6 },
  },
  {
    id: 4,
    name: "Thảo Vy",
    className: "A1",
    scores: { html: 9.5, js: 9, react: 8 },
  },
  {
    id: 5,
    name: "Đức Long",
    className: "A1",
    scores: { html: 6, js: null, react: 7 },
  },
  {
    id: 6,
    name: "Mai Chi",
    className: "A1",
    scores: { html: 7, js: 7.5, react: 8 },
  },
  {
    id: 7,
    name: "Ngọc Hân",
    className: "A2",
    scores: { html: 8, js: 9.5, react: 9 },
  },
  {
    id: 8,
    name: "Quốc Bảo",
    className: "A2",
    scores: { html: 4, js: 5, react: 3.5 },
  },
  {
    id: 9,
    name: "Khánh Linh",
    className: "A2",
    scores: { html: 7.5, js: 8, react: 6.5 },
  },
  {
    id: 10,
    name: "Tuấn Kiệt",
    className: "A2",
    scores: { html: 6.5, js: 7, react: 5.5 },
  },
  {
    id: 11,
    name: "Phương Thảo",
    className: "A2",
    scores: { html: 8.5, js: 9.5, react: 10 },
  },
  {
    id: 12,
    name: "Hoàng Nam",
    className: "A2",
    scores: { html: 5.5, js: 6, react: 5 },
  },
];

const emptyStudents = [];

const addAverage = (students) => {
  if (!students.length) return [];

  return students.map((student) => {
    const scores = Object.values(student.scores);
    const averageScore = Number(
      (
        scores.reduce((total, score) => total + (score ? score : 0), 0) /
        scores.length
      ).toFixed(1),
    );

    let rank;

    if (averageScore >= 8) {
      rank = "Giỏi";
    } else if (averageScore >= 6.5) {
      rank = "Khá";
    } else if (averageScore >= 5) {
      rank = "Trung bình";
    } else {
      rank = "Yếu";
    }

    return {
      ...student,
      average: averageScore,
      rank: rank,
    };
  });
};

// console.log(addAverage(students));

const groupByClass = (students) => {
  if (!students.length) return {};

  return students.reduce((group, student) => {
    group[student.className] = [...(group[student.className] ?? []), student];

    return group;
  }, {});
};

// console.log(groupByClass(students));

const classSummary = (students) => {
  if (!students.length) return {};

  const group = groupByClass(students);

  const result = Object.entries(group).reduce((acc, cur) => {
    const [className, list] = cur;

    const averageClass = addAverage(list);

    const classRank = {};

    averageClass.forEach((student) => {
      classRank[student.rank] = (classRank[student.rank] ?? 0) + 1;
    });

    acc[className] = {
      numOfStudent: list.length,
      classAverage: Number(
        (
          averageClass.reduce((total, student) => {
            return total + student.average;
          }, 0) / list.length
        ).toFixed(1),
      ),
      classRank,
    };

    return acc;
  }, {});

  return result;
};

// console.log(classSummary(students));

const topBySubject = (students, subject) => {
  if (!students.length) return [];

  const studentScores = [...students].sort((a, b) => {
    return b.scores[subject] - a.scores[subject];
  });

  const highestScore = studentScores[0].scores[subject];

  return studentScores.filter(
    (student) => student.scores[subject] === highestScore,
  );
};

// console.log(topBySubject(students, "js"));

// console.table({
//   addAverage: addAverage(students),
//   groupByClass: groupByClass(students),
//   classSummary: classSummary(students),
//   topBySubject: topBySubject(students, "html"),
// });

const scores = { html: 10, js: 20 };

console.log(Object.entries(scores));
