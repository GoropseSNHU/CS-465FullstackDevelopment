const mongoose = require('mongoose');
const Trip = require('../models/travlr');
const Model = mongoose.model('trips');

const tripsFindByCode = async(req, res) => {
    const q = await Model
        .find({'code': req.params.tripCode})
        .exec();

    if(lq)
        {
            return res 
                .status(404)
                .json(err)
        }
    else
        {
            return res
                .status(200)
                .json(q);
        }
};

 // POST: /trips - add a new trip
const tripsAddTrip = async (req, res) => {
    console.log('TravelController#tripsAddTrip', req.body);
    getUser(req, res, (req, res) => {
        tripModel
            .create(
                {
                    code: req.body.code,
                    name: req.body.name,
                    length: req.body.length,
                    start: req.body.start,
                    resort: req.body.resort,
                    perPerson: req.body.perPerson,
                    image: req.body.image,
                    description: req.body.description,
                },
                (err, trip) => {
                    if (err) {
                        return res
                            .status(400) //bad request
                            .json(err);
                    } else {
                        return res
                            .status(201) //creates
                            .json(trip);
                    }
                }
            );
    });
}; 
// PUT: /trips/:tripCode - update a single trip
const tripsUpdateTrip = async (req, res) => {
    console.log('TravelController#tripsUpdateTrip', req.body);
    getUser(req, res, (req, res) => {
        tripModel
            .findOneAndUpdate({
                code: req.params.tripCode
            },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description,
            },
            {
                new: true
            })
            .then((trip) => {
                if (!trip) {
                    return res
                        .status(404)
                        .send({ message: 'Trip not found with code ' + req.params.tripCode });
                }
                res
                    .status(200)
                    .send(trip);
            })
            .catch((err) => {
                if (err.kind === 'ObjectId') {
                    return res
                        .status(404)
                        .send({ message: 'Trip not found with code ' + req.params.tripCode});
                }
                return res
                    .status(500) // server error
                    .json(err);
            });
    });
};


module.exports = {tripsList, tripsFindByCode, tripsAddTrip, tripsUpdateTrip};