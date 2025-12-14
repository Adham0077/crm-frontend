import { Button } from "@/components/ui/button";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import { useEditTeacher } from "../service/mutation/useEditTeacher";
import type { TeacherProfileT } from "../../admin/type";

const profileSchema = z.object({
  name: z.string().min(2, "Name kamida 2 ta belgi"),
});

interface Props {
  teacherId: string;
  defaultValueData?: TeacherProfileT;
  closeModel: () => void
}

export const TeacherProfileForm = ({
  teacherId,
  defaultValueData,
  closeModel
}: Props) => {
  const { mutate, isPending } = useEditTeacher();
  const client = useQueryClient();

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: defaultValueData?.data?.name || "",
    },
  });

  const onSubmit = (data: z.infer<typeof profileSchema>) => {
    mutate(
      {
        name: data.name,
      },
      {
        onSuccess: (res) => {
          toast.success(res.message?.uz || "Profil yangilandi", {
            position: "bottom-right",
          });

          client.invalidateQueries({
            queryKey: ["teacher", teacherId],
          });
          closeModel()
        },
        onError: () => {
          toast.error("Xatolik yuz berdi");
        },
      }
    );
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 mt-6"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Ismingiz" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="w-full" type="submit">
          {isPending ? <Spinner /> : "Save changes"}
        </Button>
      </form>
    </Form>
  );
};
