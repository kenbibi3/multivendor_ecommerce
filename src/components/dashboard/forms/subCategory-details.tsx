"use client";

import { FC, useEffect } from "react";
import { Category, SubCategory } from "@prisma/client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { SubCategoryFormSchema } from "@/lib/schemas";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ImageUpload from "../shared/image-upload";


import { v4 } from "uuid";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { upsertsubCategory } from "@/queries/subCategory";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface subCategoryDetailsProps {
  data?: SubCategory;
  categories: Category[];
}

const subCategoryDetails: FC<subCategoryDetailsProps> = ({ data, categories }) => {
  const { toast } = useToast();
  const router = useRouter();

  // 🚨 DEFAULT VALUES 100% propres
  const form = useForm<z.infer<typeof SubCategoryFormSchema>>({
    resolver: zodResolver(SubCategoryFormSchema),
    mode: "onChange",
    defaultValues: {
      name: data?.name ?? "",
      image: data?.image ? [{ url: data.image }] : [],
      url: data?.url ?? "",
      featured: data?.featured ?? false,
    },
  });

  const isLoading = form.formState.isSubmitting;

  // 🚨 RESET propre — jamais de undefined
  useEffect(() => {
    if (data) {
      form.reset({
        name: data.name ?? "",
        image: data.image ? [{ url: data.image }] : [],
        url: data.url ?? "",
        featured: data.featured ?? false,
      });
    }
  }, [data, form]);

  const handleSubmit = async (values: z.infer<typeof SubCategoryFormSchema>) => {
    try {
      const response = await upsertsubCategory({
        id: data?.id ?? v4(),
        name: values.name,
        image: values.image[0].url,
        url: values.url,
        featured: values.featured,
         categoryId: values.categoryId,
        
      });

      toast({
        title: data?.id
          ? "subCategory has been updated."
          : `Congratulations! '${response?.name}' is now created.`,
      });

      data?.id ? router.refresh() : router.push("/dashboard/admin/subCategories");
    } catch (error: any) {
      console.log(error);
      toast({
        variant: "destructive",
        title: "Oops!",
        description: error.toString(),
      });
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>subCategory Information</CardTitle>
        <CardDescription>
          {data?.id
            ? `Update ${data.name} subCategory information.`
            : "Let's create a subCategory."}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">

            {/* IMAGE */}
            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <ImageUpload
                      type="profile"
                      value={field.value?.map((img) => img.url) ?? []}
                      disabled={isLoading}
                      onChange={(url) => field.onChange([{ url }])}
                      onRemove={(url) =>
                        field.onChange(
                          field.value.filter((i) => i.url !== url)
                        )
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* NAME */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>subCategory name</FormLabel>
                  <FormControl>
                    <Input placeholder="Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* URL */}
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>subCategory url</FormLabel>
                  <FormControl>
                    <Input placeholder="/subCategory-url" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             {/* Category */}
             <FormField
                disabled={isLoading}
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Category</FormLabel>
                    <Select
                      disabled={isLoading || categories.length == 0}
                      onValueChange={field.onChange}
                      value={field.value}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            defaultValue={field.value}
                            placeholder="Select a category"
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            {/* FEATURED */}
            <FormField
              control={form.control}
              name="featured"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 rounded-md border p-4">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={(checked) => field.onChange(!!checked)}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Featured</FormLabel>
                    <FormDescription>
                      This subCategory will appear on the home page.
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />

            <Button type="submit" disabled={isLoading}>
              {isLoading
                ? "Loading..."
                : data?.id
                ? "Save category information"
                : "Create subCategory"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default subCategoryDetails;
