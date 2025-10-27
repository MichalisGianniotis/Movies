import { Star } from "lucide-react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { movies } from "@/data/movies"

const MoviePage = async ({params}) => {

  const {slug} = await params;
  
  const movie = movies.find(movie => movie.slug === slug);

  /* const movie = {
    title: "Inception",
    year: "2010",
    rating: 8.8,
    duration: "2h 28m",
    genres: ["Sci-Fi", "Action", "Thriller"],
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster.",
    director: "Christopher Nolan",
    actors: [
      { name: "Leonardo DiCaprio", role: "Cobb" },
      { name: "Joseph Gordon-Levitt", role: "Arthur" },
      { name: "Elliot Page", role: "Ariadne" },
      { name: "Tom Hardy", role: "Eames" },
      { name: "Ken Watanabe", role: "Saito" },
    ],
  } */

  return (
    <main className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8">
        {/* Movie Poster */}
        <div className="w-full">
          <div className="aspect-[2/3] relative rounded-lg overflow-hidden shadow-md">
            <Image
              src={movie.imageUrl}
              alt={movie.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Movie Details */}
        <div className="space-y-6">
          <div>
            <div className="flex items-baseline justify-between">
              <h1 className="text-3xl font-bold tracking-tight">{movie.title}</h1>
              <span className="text-muted-foreground">{movie.releaseYear}</span>
            </div>

            <div className="flex items-center gap-4 mt-2">

              <div className="flex items-center">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                <span className="font-medium">{movie.rating}/10</span>
              </div>
              <span className="text-muted-foreground">{movie.duration}</span>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {movie.genres.map((genre) => (
                <Badge key={genre} variant="secondary">
                  {genre}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <h2 className="text-xl font-semibold mb-2">Overview</h2>
            <p className="text-muted-foreground leading-relaxed">{movie.description}</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Director</h2>
            <p>{movie.director}</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-3">Cast</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4">
              {movie.actors.map((actor) => (
                <div key={actor.name} className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                    {actor.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{actor.name}</p>
                    <p className="text-sm text-muted-foreground">{actor.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default MoviePage
