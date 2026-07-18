const Joi = require('joi')

module.exports.placeSchema = Joi.object({
    place : Joi.object({
        title : Joi.string().required(),
        description : Joi.string().required(),
        location : Joi.string().required(),
        state : Joi.string().required(),
        category : Joi.string().required(),
        image : Joi.string().allow("",null),
    }).required()
})

module.exports.reviewSchema = Joi.object({
    review : Joi.object({
        rating : Joi.number().required().min(1).max(5),
        comment : Joi.string().required(),
    }).required()
});

module.exports.festivalSchema = Joi.object({
    festival : Joi.object({
        name : Joi.string().required(),
        description : Joi.string().required(),
        location : Joi.string().required(),
        dates : Joi.string().required(),
        image : Joi.string().allow("",null),
    }).required()
})

module.exports.packageSchema = Joi.object({
    package: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        imageUrl: Joi.string().allow("", null),
        duration: Joi.string().required(),
        price: Joi.number().required().min(0),
        category: Joi.string().valid("Nature", "Cultural", "Adventure", "Religious").required(),
        location: Joi.string().required(),
        places: Joi.string().allow("", null),
        itinerary: Joi.array().items(
            Joi.object({
                day: Joi.number().allow("", null),
                title: Joi.string().allow("", null),
                description: Joi.string().allow("", null)
            })
        ).default([]),
        coordinates: Joi.object({
            lat: Joi.number().allow("", null),
            lng: Joi.number().allow("", null)
        }).default({})
    }).required()
});