const RNBlobUtil = {
  config: jest.fn(() => ({
    fetch: jest.fn(() => Promise.resolve({ path: jest.fn(() => '/tmp/mock-file') })),
  })),
  fs: {
    dirs: {
      DownloadDir: '/tmp',
    },
    unlink: jest.fn(() => Promise.resolve()),
  },
  android: {
    actionViewIntent: jest.fn(() => Promise.resolve()),
  },
  ios: {
    presentPreview: jest.fn(),
  },
};

export default RNBlobUtil;
