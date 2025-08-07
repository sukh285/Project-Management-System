import mongoose, { Schema } from "mongoose";

const projectNoteSchema = new Schema(
  {
    project: {
      type: Schema.Types.ObjectId, //associate other table objects using project id
      ref: "Project", // for reference to which type
      reqired: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId, //link user table
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const ProjectNote = mongoose.model("ProjectNote", projectNoteSchema);
