
import { prisma } from "../../lib/prisma.js";
export const addToWatchList = async (req, res) => {
    const { movieId, status, rating, notes } = req.body;


    try {



        //? verify movie is exists or not
        const movie = await prisma.movie.findUnique({
            where: {
                id: movieId
            }
        })


        if (!movie) {
            return res.status(404).json({ error: "Movie not found" })
        }


        //? check if already exists...
        //! Wrong existingMovie validation...(Why??)

        // const existInWatchList = await prisma.watchListItem.findUnique({
        //     where:{
        //     userId_movieId: {
        //                 userId: req.user.id,
        //                   movieId:movieId             
        //     }

        //     }
        // })

        // if(existInWatchList){
        //     return res.status(400).json({
        //         error: "Movie already exists in the watchlist"
        //     })
        // }


        const watchlistItems = await prisma.watchListItem.create({
            data: {
                userId: req.user.payload.userId,
                movieId,
                status: status || "PLANNED",
                rating,
                notes
            },
        })

        return res.status(201).json({
            success: true,
            data: {
                watchlistItems
            }
        })

    } catch (error) {
        console.error(`Something went wrong`, error)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }

}



export const removeMovieFromWatchList = async (req, res) => {

    const watchlistMovie = await prisma.watchListItem.findUnique({
        where: {
            id: req.params.id
        }
    })

    if (!watchlistMovie) {
        return res.status(404).json({
            error: "Movie not found..."
        })
    }

    if (watchlistMovie.userId !== req.user.payload.userId) {
        return res.status(403).json({
            error: "Not allowed to update this watchlist movie"
        })
    }


    await prisma.watchListItem.delete({
        where: {
            id: req.params.id
        }
    })

    return res.status(200).json({
        success: true,
        message: "Movie removed from watchlist"
    })

}



export const updateWatchListMovie = async (req, res) => {
    const { status, rating, notes } = req.body;

    const watchListMovie = await prisma.watchListItem.findUnique({
        where: {
            id: req.params.id
        }
    })

    if (!watchListMovie) {
        return res.status(404).json({
            error: "WatchList item not found"
        })
    }

    if (watchListMovie.userId !== req.user.payload.userId) {
        return res.status(403).json({
            error: "Not allowed to update this watchList movie"
        })
    }


    const updateData = {};

    if (status !== undefined) updateData.status = status.toUpperCase();
    if (rating !== undefined) updateData.rating = rating;
    if (notes !== undefined) updateData.notes = notes;

    const updateItem = await prisma.watchListItem.update({
        where: {
            id: req.params.id
        },
        data: updateData
    })

    return res.status(200).json({
        success: true,
        data: {
            watchListItem: updateItem
        }
    })

}