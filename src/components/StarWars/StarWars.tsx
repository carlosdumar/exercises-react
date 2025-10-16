"use client";

import useFetch from "src/hooks/useFetch";
import useForm from "src/hooks/useForm";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Skeleton } from "../ui/skeleton";
import MasterList from "./MasterList";
import { ChangeEvent, useMemo, useState } from "react";
import { Input } from "../ui/input";
import { Label } from "@radix-ui/react-label";
import Image from "next/image";

const StarWars = () => {
  const { data, loading, error } = useFetch();
  const [filters, setFilters] = useState<string>("");

  const initialValue = {
    character: "",
  };

  const handleSubmit = (formData) => {
    console.log("formData", formData);
  };

  const handleFilterChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setFilters(value);
  };

  const filteredCharacters = useMemo(() => {
    return data?.filter((character) =>
      character.name.toLowerCase().includes(filters.toLowerCase())
    );
  }, [data, filters]);

  const {
    values,
    handleChange,
    handleSubmit: onSubmit,
    resetFrom,
  } = useForm(initialValue, handleSubmit);

  const createSkelton = () => {
    return (
      <TableRow>
        <TableCell>
          <Skeleton className="h-4 w-[150px]" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-4 w-[150px]" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-4 w-[150px]" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-4 w-[150px]" />
        </TableCell>
      </TableRow>
    );
  };
  console.log("data", data);

  return (
    <div className="flex flex-col space-y-2">
      <form onSubmit={onSubmit} className="relative flex flex-row space-x-6">
        <input
          type="text"
          value={values.character}
          name="character"
          onChange={handleChange}
          placeholder="Type a character to find"
          className="px-5 h-12 text-base border"
        />
        <button
          type="submit"
          className="cursor-pointer hover:bg-gray-700 rounded px-4 bg-gray-300 text-white"
        >
          Search
        </button>
        <button
          type="button"
          onClick={resetFrom}
          className="cursor-pointer hover:bg-gray-700 rounded px-4 bg-gray-300 text-white"
        >
          Clear
        </button>
      </form>
      <div>
        <Label htmlFor="filter-input">Filter:</Label>
        <Input
          type="text"
          id="filter-input"
          name="filter"
          placeholder="filter characters"
          onChange={handleFilterChange}
          value={filters}
        />
      </div>
      <Table>
        <TableCaption>A list of Star Wars characters.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Id</TableHead>
            <TableHead>Name</TableHead>
            {/* <TableHead>Masters</TableHead> */}
            <TableHead>Image</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading
            ? createSkelton()
            : filteredCharacters?.map((item) => {
                const { uid, name, url } = item;
                return (
                  <TableRow key={uid}>
                    <TableCell>{uid}</TableCell>
                    <TableCell>{name}</TableCell>
                    {/* <TableCell>
                      {Array.isArray(masters) ? (
                        <MasterList masters={masters} />
                      ) : (
                        masters
                      )}
                    </TableCell> */}
                    <TableCell>
                      <Image
                        src={url}
                        alt="character image"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        width="70"
                        height="70"
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
        </TableBody>
      </Table>
    </div>
  );
};

export default StarWars;
