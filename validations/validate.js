function validate(schema) {
  return (req, res, next) => {
    console.log("Request body:", req.body);
    const result = schema.safeParse(req.body);
    console.log("Validation result:", result);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues,
      });
    }

    next();
  };
}

export default validate;
