"use server";

import { MovieData } from "@/types/film";

export async function GetMovieData(movie: string): Promise<{
  data ?: MovieData
}>{
  try{

    const res = await fetch(`http://www.omdbapi.com/?t=${encodeURIComponent(movie)}&apikey=${process.env.OMDB_API_KEY}`);
    const data = await res.json();
    if(data){
    return { data };
    }
    else{
      return {};
    }
  }
  catch(error){
    console.error(error);
    return {}
  }

}

//`http://www.omdbapi.com/?t=${encodeURIComponent(movie)}&apikey=${process.env.OMDB_API_KEY}`