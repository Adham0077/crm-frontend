
import React, { useState } from "react";
import Cookies from "js-cookie";
import { Spinner } from "@/components/ui/spinner";
import { UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Navigate } from "react-router-dom";

import { useTeacherProfile } from "../teacher/service/query/useTeacherProfile";
import { useUploadProfile } from "../teacher/service/mutation/useUploadProfile";
import { TeacherProfileForm } from "../teacher/components/profileForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Info = ({ label, value }: { label: string; value?: string }) => (
  <div>
    <p className="text-xs text-gray-500">{label}</p>
    <p className="font-medium">{value || "—"}</p>
  </div>
);


export const Profile = () => {
  const id = Cookies.get("id");
  if (!id) return <Navigate to="/" />;

  const [open, setOpen] = useState(false);

  const client = useQueryClient();
  const { data, isLoading, isFetching } = useTeacherProfile(id);
  const { mutate, isPending } = useUploadProfile();

  const uploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const file = e.target.files[0];

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    mutate(formData, {
      onSuccess: () => {
        client.invalidateQueries({ queryKey: ["teacher", id] });
        toast.success("Profile image updated");
      },
    });
  };

  if (isLoading) return <Spinner />;

  const teacher = data?.data;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-sm text-muted-foreground">
          Teacher panel · Profile
        </p>
      </div>

      <div className="bg-white border rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="h-24 w-24 rounded-full overflow-hidden border flex items-center justify-center">
              {isPending || isFetching ? (
                <Spinner />
              ) : teacher?.avatarUrl ? (
                <img
                  src={teacher.avatarUrl}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserIcon className="h-12 w-12 text-gray-400" />
              )}
            </div>

            <label
              htmlFor="upload_image"
              className="ml-4 cursor-pointer text-indigo-600"
            >
              Change
            </label>

            <input
              hidden
              id="upload_image"
              type="file"
              accept="image/png, image/jpg, image/jpeg"
              onChange={uploadImage}
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold">{teacher?.name}</h2>
            <p className="text-sm text-gray-500">{teacher?.username}</p>
            <span
              className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium
                ${teacher?.isActive
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
                }`}
            >
              {teacher?.isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        <Info label="Role" value={teacher?.role} />

        <div>
          <p className="text-sm text-gray-500 mb-2">Specifications</p>
          <div className="flex flex-wrap gap-2">
            {teacher?.specifications.map((spec) => (
              <span
                key={spec.id}
                className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs"
              >
                {spec.name}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-500 mb-2">Groups</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {teacher?.groups.map((group) => (
              <div
                key={group.id}
                className="border rounded-lg p-3 text-sm"
              >
                <p className="font-medium">{group.name}</p>
                <p className="text-xs text-gray-500">
                  {group.startTime} → {group.endTime}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <Button onClick={() => setOpen(true)}>
            Change Profile
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>

          <TeacherProfileForm
            teacherId={id}
            defaultValueData={data}
            closeModel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};


