import { useQuery } from "@tanstack/react-query";
import { request } from "@/config/request";
import { type StudentsResponse  } from "../../../admin/type";

export const useStudentList = () => {
  return useQuery({
    queryKey: ['student_list'],
    queryFn: () => request.get<StudentsResponse>('/student/my-students').then((res) => res.data)
  })
}
