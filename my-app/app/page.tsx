"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { GetMovieData } from "./actions";
import { useState } from "react";
import { MovieData } from "@/types/film";
import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";

function Submitbutton() {
  return (
    <Button type="submit">
      <Search className="w-4 h-4" />
    </Button>
  );
}

export default function Home() {
  const [movie, setMovie] = useState<MovieData | null>(null);
  const [nomovie, setNomovie] = useState<string>("");

  const handleSearch = async (formdata: FormData) => {
  const movieName = formdata.get("movie");

  if (typeof movieName !== "string") return;

  const result = await GetMovieData(movieName);

  if (result.data) {
    setMovie(result.data);
    setNomovie(""); 
  } else {
    setMovie(null); 
    setNomovie("No movie with this name, please try again...");
  }
};

  return (
    <>
      <div className="text-black bg-linear-to-b from-red-300 to-red-50 font-bold text-3xl w-screen h-screen text-center flex items-center justify-center flex-col gap-2">
        <div className="flex gap-2">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              await handleSearch(formData);
            }}
          >
            <Input
              name="movie"
              type="text"
              placeholder="Enter the Movie name..."
              className="bg-white/90 w-72"
              required
            />
            <Submitbutton />
          </form>
        </div>
        {nomovie && (
  <div>
    <Card>
      <CardContent>
        <h1>Nothing</h1>
      </CardContent>
    </Card>
  </div>
)}
        {movie && (
        <div>
          <Card>
            <CardContent className="flex-col">
              Movie Name: {movie.Title}<br></br>
              Runtime: {movie.Runtime}<br></br>
              Year: {movie.Year}, 
              Released: {movie.Released}<br></br>
              Rated: {movie.Rated}<br></br>
            </CardContent>
          </Card>
        </div>
      )}
      </div>

      
    </>
  );
}
