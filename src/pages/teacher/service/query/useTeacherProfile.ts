import { request } from "@/config/request";
import { useQuery } from "@tanstack/react-query";
import type { TeacherProfileT } from "../../../admin/type";

export const useTeacherProfile = (id: string) => {
    return useQuery({
        queryKey: ["teacher", id],
        queryFn: () =>
            request
                .get<TeacherProfileT>(`/teacher/details`)
                .then((res) => res.data),
    });
};
