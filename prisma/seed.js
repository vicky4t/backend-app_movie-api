import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({ 
  adapter: new PrismaPg(process.env.DATABASE_URL) 
});

const creatorId = process.env.CREATOR_ID;


const movies = [
  {
    title: "The Matrix",
    overview: "A computer hacker discovers the reality he knows is a simulation and joins a rebellion against intelligent machines.",
    releaseYear: 1999,
    genres: ["Action", "Sci-Fi"],
    runtime: 136,
    posterUrl: "https://example.com/posters/the-matrix.jpg",
    createdBy: creatorId,
  },
  {
    title: "Inception",
    overview: "A skilled thief enters people's dreams to steal secrets but is given a chance to erase his past.",
    releaseYear: 2010,
    genres: ["Action", "Sci-Fi", "Thriller"],
    runtime: 148,
    posterUrl: "https://example.com/posters/inception.jpg",
    createdBy: creatorId,
  },
  {
    title: "Interstellar",
    overview: "A group of astronauts travel through a wormhole in search of a new home for humanity.",
    releaseYear: 2014,
    genres: ["Adventure", "Drama", "Sci-Fi"],
    runtime: 169,
    posterUrl: "https://example.com/posters/interstellar.jpg",
    createdBy: creatorId,
  },
  {
    title: "The Dark Knight",
    overview: "Batman faces the Joker, a criminal mastermind who throws Gotham City into chaos.",
    releaseYear: 2008,
    genres: ["Action", "Crime", "Drama"],
    runtime: 152,
    posterUrl: "https://example.com/posters/the-dark-knight.jpg",
    createdBy: creatorId,
  },
  {
    title: "Avengers: Endgame",
    overview: "The Avengers assemble for one final battle to reverse the destruction caused by Thanos.",
    releaseYear: 2019,
    genres: ["Action", "Adventure", "Sci-Fi"],
    runtime: 181,
    posterUrl: "https://example.com/posters/endgame.jpg",
    createdBy: creatorId,
  },
  {
    title: "Titanic",
    overview: "A young couple from different social classes fall in love aboard the ill-fated RMS Titanic.",
    releaseYear: 1997,
    genres: ["Drama", "Romance"],
    runtime: 194,
    posterUrl: "https://example.com/posters/titanic.jpg",
    createdBy: creatorId,
  },
  {
    title: "Gladiator",
    overview: "A betrayed Roman general seeks revenge against the corrupt emperor who murdered his family.",
    releaseYear: 2000,
    genres: ["Action", "Adventure", "Drama"],
    runtime: 155,
    posterUrl: "https://example.com/posters/gladiator.jpg",
    createdBy: creatorId,
  },
  {
    title: "The Shawshank Redemption",
    overview: "A banker sentenced to life in prison forms a lasting friendship while never losing hope.",
    releaseYear: 1994,
    genres: ["Drama"],
    runtime: 142,
    posterUrl: "https://example.com/posters/shawshank.jpg",
    createdBy: creatorId,
  },
  {
    title: "Spider-Man: No Way Home",
    overview: "Peter Parker seeks help from Doctor Strange after his identity is revealed to the world.",
    releaseYear: 2021,
    genres: ["Action", "Adventure", "Fantasy"],
    runtime: 148,
    posterUrl: "https://example.com/posters/no-way-home.jpg",
    createdBy: creatorId,
  },
  {
    title: "Dune",
    overview: "A young nobleman embarks on a dangerous journey to protect his family and secure the future of his people.",
    releaseYear: 2021,
    genres: ["Adventure", "Drama", "Sci-Fi"],
    runtime: 155,
    posterUrl: "https://example.com/posters/dune.jpg",
    createdBy: creatorId,
  },
];

const main = async () => {
    console.log("seeding movies...");

    for (const movie of movies){
        const { createdBy, ...movieData } = movie;
        await prisma.movie.create({
            data: {
                ...movieData,
                creator: { connect: { id: creatorId } }
            }
        });
        console.log(`created movie: ${movie.title}`);
    }
    console.log("seeding completed..");
}

main().catch( (err) =>{
    console.error(err);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect()
});