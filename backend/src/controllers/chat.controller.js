import { generateStreamToken } from "../lib/stream.js";


export async function getStreamToken(req, res) {
  try {
    // Logic to get the Stream token
    const token = await generateStreamToken(req.user.id);
    res.status(200).json({ token });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error generating token", error: error.message });
  }
}
