const Clipboard = {
  getString: jest.fn(() => Promise.resolve('')),
  setString: jest.fn(),
};

export default Clipboard;
