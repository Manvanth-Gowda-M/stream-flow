
const EventEmitter = require('events');

class StreamFlow extends EventEmitter {
  constructor() {
    super();
    this.pipeline = [];
  }

  pipe(fn) {
    this.pipeline.push(fn);
    return this;
  }

  async process(data) {
    let result = data;
    for (const fn of this.pipeline) {
      result = await fn(result);
    }
    this.emit('done', result);
    return result;
  }
}

module.exports = StreamFlow;
