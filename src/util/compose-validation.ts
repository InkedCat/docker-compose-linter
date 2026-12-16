import { Ajv2020 } from "ajv/dist/2020.js";

import { schemaLoader } from "./schema-loader";
import { ComposeValidationError } from "../errors/compose-validation-error";

const validationComposeSchema = (content: object) => {
  const ajv = new Ajv2020({
    allErrors: true,
    strict: false,
    strictSchema: false,
    allowUnionTypes: true,
    logger: false,
  });

  const composeSchema = schemaLoader("compose");
  const validate = ajv.compile(composeSchema);
  const isValid = validate(content);

  if (!isValid && Array.isArray(validate.errors)) {
    // TODO: Get all errors
    throw new ComposeValidationError(validate.errors[0]);
  }
};

export { validationComposeSchema };
