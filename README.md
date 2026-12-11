# merge-three-collections

`merge(collection_1, collection_2, collection_3): number[]`

Returns one array sorted ascending.

- `collection_1`, `collection_3`: already sorted ascending (min -> max)
- `collection_2`: already sorted descending (max -> min)
- No `sort` function is used. The implementation is a 3-way merge in O(n) time.

## Requirements
- Node.js 18+ (includes npm)

## Setup
```bash
npm install
```

## Run the demo
```bash
npm start
```

## Run unit tests
```bash
npm test
npm run test:coverage   # with coverage report
```

## Layout
```
src/merge.ts          implementation
src/index.ts          public export
src/demo.ts           small runnable example
tests/merge.test.ts   Jest unit tests
```
