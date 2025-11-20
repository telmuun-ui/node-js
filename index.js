// import chalk from "chalk";

// console.log(chalk.green("Hello world!"));
import fs from "fs";

const data = fs.readFileSync("./node.json", "utf-8");

const parsed = JSON.parse(data);
// const findUserEmail = (email) => {
//   const findUser = parsed.find((value));
//   return findUser;
// };
// console.log(parsed);
// 3. jobTitle aar filterdene
// const filterJob = (a) => {
//   return parsed.filter((b) => b.jobTitle === a);
// };
// console.log(filterJob("Software Engineer"));

// department aar filterdene
// const filterByDepartment = (a) => {
//   return parsed.filter((b) => b.department === a);
// };
// console.log(filterByDepartment("Business"));

// 5. Emaileer hereglech ustgaad users.json update
// const deleteUser = (email) => {
//   const foundUser = parsed.find((user) => user.email === email);
//   if (!foundUser) return "User not found";
//   const others = parsed.filter((user) => user.email !== email);
//   fs.writeFileSync("./node.json", JSON.stringify(others));
//   return "Success";
// };
// console.log(deleteUser("amaraa.bold@example.com"));
// 6.  Emaileer hereglech olood jobtitle, department 2iig oorchlono tegeed users.json update
// const uptadeUser = ({ email, jobTitle, department }) => {
//   const found = parsed.find((user) => user.email === email);
//   if (!found) return "User not found";
//   const uptadeData = parsed.map((user) => {
//     if (user.email === email) {
//       user.jobTitle = jobTitle;
//       user.department = department;
//       return user;
//     } else {
//       return user;
//     }
//   });
//   fs.writeFileSync("./node.json", JSON.stringify(uptadeData));
// };
// console.log(
//   uptadeUser({
//     email: "tselmuun.ganbat@example.com",
//     jobTitle: "UI/UX Designer",
//     department: "Business",
//   })
// );

const lineCount = data.split("\n").length;

console.log("Line count:", lineCount);
