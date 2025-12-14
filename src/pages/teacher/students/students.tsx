import React from "react";
import { useNavigate } from "react-router-dom";
import type { ColumnDef } from "@tanstack/react-table";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { useStudentList } from "../service/query/useStudentList";
import { StudentTable } from "../components/studentTable";

type StudentDatas = {
  count: number;
  name: string;
  id?: string;
  email: string;
  group: string | null;
  isActive?: boolean;
};

export const Students = () => {
  const { data, isLoading } = useStudentList();
  const navigate = useNavigate();

  const students = React.useMemo(() => {
    if (!Array.isArray(data?.data)) return [];

    return data.data.map((item, index) => ({
      id: item.id,
      count: index + 1,
      name: item.name,
      group: item.group.name,
      email: item.email,
      grade: item.grade,
      behavior: item.behavior,
    }));
  }, [data]);

  const columns: ColumnDef<StudentDatas>[] = [
    {
      accessorKey: "count",
      header: "Count",
    },
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "group",
      header: "Group",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        return (
          <Button
            onClick={() => navigate(`/app/teacher/students/${row.original.id}`)}
          >
            Detail
          </Button>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Students
          </h1>
          <p className="text-sm text-muted-foreground">
            Teacher panel · Students list
          </p>
        </div>
      </div>

      <div className="shadow-sm">
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : (
          <StudentTable columns={columns} data={students} />
        )}
      </div>
    </div>
  );

};
