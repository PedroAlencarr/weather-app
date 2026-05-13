global.fetch = jest.fn(() => {
  throw new Error(
    "fetch foi chamado sem mock — registre uma resposta via (global.fetch as jest.Mock).mockResolvedValueOnce(...)",
  );
}) as unknown as typeof fetch;

beforeEach(() => {
  (global.fetch as jest.Mock).mockReset();
});
