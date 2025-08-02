import Problem from "../models/Problem.js";

export const createProblem = async (req, res) => {
  try {
    const { location, image, description } = req.body;
    const userId = req.user._id;

    const newProblem = new Problem({
      postedBy: userId,
      location,
      image,
      description,
    });

    const savedProblem = await newProblem.save();
    res.status(201).json(savedProblem);
  } catch (error) {
    res.status(500).json({ error: "Problem creation failed" });
  }
};

export const getAllProblems = async (req, res) => {
  try {
    const problems = await Problem.find()
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(problems);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch problems" });
  }
};

export const getProblemById = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id).populate("postedBy", "name email");
    if (!problem) return res.status(404).json({ error: "Problem not found" });

    res.status(200).json(problem);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch problem" });
  }
};

export const getMyProblems = async (req, res) => {
  try {
    const userId = req.user._id;
    const problems = await Problem.find({ postedBy: userId }).sort({ createdAt: -1 });
    res.status(200).json(problems);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch your problems" });
  }
};

export const updateMyProblem = async (req, res) => {
  try {
    const userId = req.user._id;
    const problemId = req.params.id;
    const { location, image, description } = req.body;

    const problem = await Problem.findOne({ _id: problemId, postedBy: userId });
    if (!problem) return res.status(404).json({ error: "Problem not found or unauthorized" });

    problem.location = location || problem.location;
    problem.image = image || problem.image;
    problem.description = description || problem.description;

    const updatedProblem = await problem.save();
    res.status(200).json(updatedProblem);
  } catch (error) {
    res.status(500).json({ error: "Failed to update problem" });
  }
};

export const deleteMyProblem = async (req, res) => {
  try {
    const userId = req.user._id;
    const problemId = req.params.id;

    const problem = await Problem.findOneAndDelete({ _id: problemId, postedBy: userId });
    if (!problem) return res.status(404).json({ error: "Problem not found or unauthorized" });

    res.status(200).json({ message: "Problem deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete problem" });
  }
};

export const addSuggestion = async (req, res) => {
  try {
    const { text } = req.body;
    const userId = req.user._id;

    const problem = await Problem.findById(req.params.id);
    if (!problem) return res.status(404).json({ error: "Problem not found" });

    problem.suggestions.push({ user: userId, text });
    await problem.save();

    res.status(200).json({ message: "Suggestion added", problem });
  } catch (error) {
    res.status(500).json({ error: "Failed to add suggestion" });
  }
};
