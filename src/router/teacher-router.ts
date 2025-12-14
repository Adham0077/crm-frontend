import { GroupDetail } from "@/pages/teacher/groups/groupe-detail";
import { StudentGrade } from "@/pages/teacher/students/student-grade";
import { Profile } from "@/pages/teacher/profile";
import { Students } from "@/pages/teacher/students/students";

export default [
  {
    path: "students",
    page: Students,
  },
  {
    path: "students/:id",
    page: StudentGrade,
  },
  {
    path: "profile",
    page: Profile,
  },
  {
    path: "group/:Gid",
    page: GroupDetail,
  },
];
