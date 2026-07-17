import { json } from "express";
import { prisma } from "../config/db.js";

const addToWatchList = async (req, res) => {
  const { movieId, status, rating, notes, userId } = req.body;

  // verify movie exist

  const movie = await prisma.movie.findUnique({
    where: { id: movieId },
  });

  if (!movie) {
    return res.status(404).json({
      error: "movie not found",
    });
  }

  const existMovieInWatchList = await prisma.watchListItem.findUnique({
    where: {
      userId_movieId: {
        userId: userId,
        movieId: movieId,
      },
    },
  });


  if (existMovieInWatchList) {
    res.status(400).json({
        message: "movie already exist in watchlist."
    })
  }

  const watchlistItem = await prisma.watchListItem.create({
    data: {
        userId,
        movieId,
        status: status ? status.toLowerCase() : "planned",
        rating,
        notes,
    },
  })

  res.status(201).json({
    status: "success",
    data: {
        watchlistItem
    }
  })

};

const updateWatchListItem = async (req, res, next) => {
  const { status, rating, notes } = req.body;

  // find watch list items and ownership 
  const watchListItem = await prisma.watchListItem.findUnique({
    where: { id: req.params.id }
  });

  if(!watchListItem){
    return res.status(404).json({ error : "watchList item not found"})
  }

  // insure only owner can update 
  if(watchListItem.userId !== req.user.id){
    return res.status(403).json({
      error: "not allowed to update this watchlist item "
    });
  }

  const updateData = {};
  if (status !== undefined) updateData.status = status.toLowerCase();
  if (rating !== undefined) updateData.rating = rating;
  if (notes !== undefined) updateData.notes = notes;

  // update watchlist item 
  const updatedItem = await prisma.watchListItem.update({
    where: {id: req.params.id},
    data: updateData
  });

  res.status(200).json({
    status: "success",
    data: {
      watchListItem : updatedItem,
    },
  });
}

const removeFromWatchList = async (req , res , next) => {
  // find watchlist items and owner ship 

  const watchlistitem = await prisma.watchListItem.findUnique({
    where : { id : req.params.id},
  });

  if (!watchlistitem) {
    return res.status(404).json({ error: "watchlist  item not found " });
  };

  // insure only user can delete 

  if (watchlistitem.userId !== req.user.id) {
    return res.status(403).json({
      error: "not allowed to update this watchlist item"
    })
  }

  await prisma.watchListItem.delete({
    where: { id: req.params.id}
  });

  res.status(201).json({ status: "success", message: "removed movie from watchlist"});
}

export { addToWatchList , removeFromWatchList , updateWatchListItem };
