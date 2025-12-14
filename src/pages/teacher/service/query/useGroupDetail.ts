import { request } from "@/config/request";
import { useQuery } from "@tanstack/react-query";
import type { GroupDetailT } from "../../../admin/type";

export const useGroupDetail = (id: string) => {
  return useQuery({
    queryKey: ["group", id],
    queryFn: () =>
      request
        .get<GroupDetailT>(`/group/for-teacher/${id}`)
        .then((res) => res.data),
  });
};
