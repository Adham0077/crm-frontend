import React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { TeacherTable } from "../../admin/components/table";
import { Spinner } from "@/components/ui/spinner";

import { useGroupsList } from "../service/query/useGroupsList";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

type Groups = {
  count: number;
  name: string;
  id?: string;
  isActive: "Active" | "Blocked";
  startTime: string;
  endTime: string;
  teacherId?: string;
  durationInMonths: string;
};

export const MyGroups = () => {
  const { data, isLoading } = useGroupsList();
  const navigate = useNavigate();


  const columns: ColumnDef<Groups>[] = [
    {
      accessorKey: "count",
      header: "Count",
    },
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "startTime",
      header: "Start Time",
    },
    {
      accessorKey: "endTime",
      header: "End Time",
    },
    {
      accessorKey: "durationInMonths",
      header: "Duration In Months",
    },
    {
      accessorKey: "isActive",
      header: "Status",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const group = row.original;

        return (
          <>
            <Button
              onClick={() => navigate(`/app/teacher/group/${group.id}`)}
            >
              Detail
            </Button>
          </>
        );
      },
    },
  ];


  const groups: Groups[] = React.useMemo(() => {
    if (!Array.isArray(data?.data)) return [];
    return data.data.map((item, index) => ({
      count: index + 1,
      id: item.id,
      isActive: item.isActive ? "Active" : "Blocked",
      name: item.name,
      teacherId: item?.teacher?.id,
      startTime: item?.startTime || "0",
      endTime: item?.endTime || "0",
      durationInMonths: `${item?.durationInMonths || "0"}`,
    }));
  }, [data]);


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Groups
          </h1>
          <p className="text-sm text-muted-foreground">
            Teacher panel · Groups list
          </p>
        </div>
      </div>

      <div className="shadow-sm">
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : (
          <>
            <TeacherTable columns={columns} data={groups} />
          </>
        )}
      </div>
    </div>
  );
};
