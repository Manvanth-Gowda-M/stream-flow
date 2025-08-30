
# StreamFlow

A high-performance, event-driven data stream processor for Node.js.

## Features
- **Pipelining**: Easily chain data transformations.
- **Concurrency**: Control parallel task execution.
- **Buffering**: Efficient batch processing support.
- **Event-Driven**: Full EventEmitter integration.

## Usage
```javascript
const { StreamFlow, transformers } = require('stream-flow');
const flow = new StreamFlow();

flow.pipe(transformers.uppercase).pipe(transformers.trim);
const result = await flow.process(' hello world ');
```
