import { useMutation, useQueryClient } from "@tanstack/react-query";
import { request } from "@/config/request";

type EvaluateData = {
  grade: number;
  behavior: string;
};

export const useUpdateGrade = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: EvaluateData) => {
      console.log("Data being sent:", data);
   
      
      try {
        const response = await request.patch(`/student/evaluate/${id}`, data);
        console.log("Success response:", response.data);
        return response.data;
      } catch (error: any) {
        throw error;
      }
    },
    onSuccess: (data) => {
      console.log("Mutation success!", data);
      queryClient.invalidateQueries({ queryKey: ["student", id] });
    },
    onError: (error: any) => {
      console.error("Mutation error:", error);
    },
  });
};
