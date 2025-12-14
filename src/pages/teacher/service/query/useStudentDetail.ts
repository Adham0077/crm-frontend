import { useQuery } from "@tanstack/react-query";
import { request } from "@/config/request";

export const useStudentDetail = (id: string) => {
  return useQuery({
    queryKey: ["student", id],
    queryFn: async () => {
      const response = await request.get(`/student/my-students/${id}`);
      return response.data;
    },
    enabled: !!id, 
  });
};
