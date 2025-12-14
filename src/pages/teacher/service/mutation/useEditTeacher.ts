import { useMutation } from "@tanstack/react-query";
import type { EditProfileT } from "../../../admin/type";
import { request } from "@/config/request";

export const useEditTeacher = () => {
  return useMutation({
    mutationFn: (data: object) =>
      request
        .patch<EditProfileT>(`/teacher/details`, data)
        .then((res) => res.data),
  });
};
