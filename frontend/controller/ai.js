import main from "../../backend/configs/gemini";

export const genereteContent = async (req, res) => {
  try {
    const { prompt } = req.body;
    await main(prompt).then((response) => {
      res.json({ result: response });
    });
  } catch (error) {
    console.log("ERROR:", error);
    res.json({ result: "Error dari AI 😢" });
  }
};
