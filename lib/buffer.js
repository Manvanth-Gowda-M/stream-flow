
class StreamBuffer {
  constructor(size = 100) {
    this.buffer = [];
    this.size = size;
  }

  push(data) {
    this.buffer.push(data);
    if (this.buffer.length > this.size) this.buffer.shift();
  }

  flush() {
    const data = [...this.buffer];
    this.buffer = [];
    return data;
  }
}

module.exports = StreamBuffer;
