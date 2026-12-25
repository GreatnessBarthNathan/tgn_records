import mongoose from 'mongoose';

const CountSchema = new mongoose.Schema({
  meetingType: {
    type: String,
    enum: [
      'NCR',
      'PEM',
      'TEN',
      'CONSECRATION',
      'TGP',
      '3DOP',
      'PROGRAM',
      'EXPECTED',
      'CHRISTMAS',
    ],
  },
  totalCount: Number,
  firstTimers: Number,
  workForce: Number,
  converts: Number,
  males: Number,
  females: Number,
  children: Number,
  enteredAt: String,
  royalChapter: String,
  editFlag: String,
  user: {
    type: mongoose.Types.ObjectId,
    ref: 'User',
  },
  rc: {
    type: mongoose.Types.ObjectId,
    ref: 'RC',
  },
});

export default mongoose.model('Count', CountSchema);
