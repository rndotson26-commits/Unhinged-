export default {
  input: {
    target: './openapi.yaml',
  },
  output: {
    target: '../api-zod/src/generated',
    schemas: 'schemas',
    client: 'react-query',
    mode: 'tags-split',
  },
  hooks: {
    afterAllFilesWrite: 'prettier --write',
  },
};
