import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStudentDetail } from "../service/query/useStudentDetail";
import { useUpdateGrade } from "../service/mutation/useUpdateGrade";
import { toast } from "sonner";

const InfoItem = ({
  label,
  value,
  highlight,
}: {
  label: string;
  value: React.ReactNode;
  highlight?: boolean;
}) => (
  <div>
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <p
      className={`font-medium ${highlight ? "text-indigo-600" : "text-gray-900"
        }`}
    >
      {value}
    </p>
  </div>
);


export const StudentGrade = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useStudentDetail(id!);
  const evaluateMutation = useUpdateGrade(id!);

  const [grade, setGrade] = useState<string>("");
  const [behavior, setBehavior] = useState<string>("");

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="p-6">
        <p className="text-red-500 mb-4">Ma'lumot topilmadi</p>
        <Button onClick={() => navigate("/app/teacher/students")}>
          Back
        </Button>
      </div>
    );
  }

  const student = data.data;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!grade || !behavior) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const result = await evaluateMutation.mutateAsync({
        grade: Number(grade),
        behavior: String(behavior),
      });

      console.log("Mutation result:", result);
      toast.success("Student evaluation saved successfully");

      setGrade("");
      setBehavior("");
    } catch (error: any) {
      console.error("Catch block error:", error);

      toast.error(
        error?.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Student Details
        </h1>
        <p className="text-sm text-gray-500">
          Teacher Panel · Student Evaluation
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Spinner />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {/* Student Info */}
          <div className="bg-white border rounded-2xl shadow-sm">
            <div className="px-5 py-4 border-b">
              <h2 className="text-lg font-semibold text-gray-900">
                Student Information
              </h2>
            </div>

            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <InfoItem label="Name" value={student.name} />
              <InfoItem label="Email" value={student.email} />
              <InfoItem label="Group" value={student.group?.name || "—"} />

              <div>
                <p className="text-xs text-gray-500 mb-1">Status</p>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium
                  ${student.isActive
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                    }`}
                >
                  {student.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <InfoItem
                label="Grade"
                value={student.grade ?? "--"}
                highlight
              />
              <InfoItem
                label="Behavior"
                value={student.behavior ?? "--"}
                highlight
              />
            </div>
          </div>

          {/* Evaluation */}
          <div className="bg-white border rounded-2xl shadow-sm">
            <div className="px-5 py-4 border-b">
              <h2 className="text-lg font-semibold text-gray-900">
                Student Evaluation
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4" >
              <div className="grid grid-cols-2">
                <div>
                  <Label htmlFor="grade">Grade</Label>
                  <Input
                    id="grade"
                    type="number"
                    min="1"
                    max="5"
                    placeholder="1 - 5"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-[360px]"
                  />
                </div>

                <div>
                  <Label htmlFor="behavior">Behavior</Label>
                  <Input
                    id="behavior"
                    placeholder="Excellent / Good / Average"
                    value={behavior}
                    onChange={(e) => setBehavior(e.target.value)}
                    className="w-[360px]"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={evaluateMutation.isPending}
              >
                {evaluateMutation.isPending ? (
                  <span className="flex items-center gap-2">
                    <Spinner className="w-4 h-4" />
                    Saving...
                  </span>
                ) : (
                  "Save Evaluation"
                )}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );


};
