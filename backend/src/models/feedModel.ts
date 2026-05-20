import mongoose, { Document, Model, model, Schema } from 'mongoose';

export interface IFeed extends Document {
  message: string;
  createdAt: Date;
}

const feedSchema = new Schema<IFeed>(
  {
    message: { type: String, required: true, trim: true, maxlength: 280 },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

const Feed: Model<IFeed> = model<IFeed>('Feed', feedSchema);
export default Feed;
