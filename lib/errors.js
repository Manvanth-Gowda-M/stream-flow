
class StreamError extends Error {
  constructor(message, stage) {
    super(message);
    this.stage = stage;
  }
}

module.exports = { StreamError };
