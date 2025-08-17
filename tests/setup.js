// Global test setup for VibeCoding Perfect Starter

// Set test timeout
jest.setTimeout(10000);

// Global test utilities
global.testUtils = {
  // Helper function for async testing
  waitFor: (ms) => new Promise(resolve => setTimeout(resolve, ms)),
  
  // Mock console for testing
  mockConsole: () => {
    const originalConsole = console;
    const mockConsole = {
      log: jest.fn(),
      error: jest.fn(),
      warn: jest.fn(),
      info: jest.fn()
    };
    global.console = mockConsole;
    return {
      restore: () => { global.console = originalConsole; },
      mocks: mockConsole
    };
  }
};

// Clean up after each test
afterEach(() => {
  jest.clearAllMocks();
});

// Global test environment info
console.log('🧪 VibeCoding Test Environment Initialized');