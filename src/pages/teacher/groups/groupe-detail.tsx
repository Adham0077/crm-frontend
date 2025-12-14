import React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { TeacherTable } from "../../admin/components/table";
import { Spinner } from "@/components/ui/spinner";

import { useGroupDetail } from "../service/query/useGroupDetail";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";

type Students = {
    id?: string;
    count: number;
    name: string;
    email: string;
};

export const GroupDetail = () => {
    const { Gid } = useParams();
    const navigate = useNavigate();

    const { data, isLoading } = useGroupDetail(Gid as string);

    const columns: ColumnDef<Students>[] = [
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
            id: "actions",
            header: "Actions",
            cell: ({ row }) => {
                const student = row.original;

                return (
                    <>
                        <Button
                            onClick={() => navigate(`/app/teacher/students/${student.id}`)}
                        >
                            Detail
                        </Button>
                    </>
                );

            },
        },
    ];

    const students: Students[] = React.useMemo(() => {
        return data?.data.students.map((item, index) => ({
            id: item.id,
            count: index + 1,
            name: item.name,
            email: item.email

        })) ?? [];
    }, [data]);

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Group Details
                    </h1>
                    <p className="text-sm text-gray-500">
                        Teacher Panel · Group Information
                    </p>
                </div>
            </div>

            {isLoading ? (
                <Spinner />
            ) : (
                <>
                    <div className="grid grid-cols-5 bg-white rounded-md border p-5 shadow-sm">
                        <div>
                            <p className="text-xs text-gray-500">Group Name</p>
                            <p className="font-medium text-gray-900">
                                {data?.data.name}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">Start Time</p>
                            <p className="font-medium text-gray-900">
                                {data?.data.startTime}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">End Time</p>
                            <p className="font-medium text-gray-900">
                                {data?.data.endTime}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">Teacher</p>
                            <p className="font-medium text-gray-900">
                                {data?.data.teacher.name}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">Total Students</p>
                            <p className="font-medium text-gray-900">
                                {data?.data.students.length}
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-md border p-5 space-y-4 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Students
                        </h2>
                        <TeacherTable columns={columns} data={students} />
                    </div>
                </>
            )}
        </div>
    );

};
