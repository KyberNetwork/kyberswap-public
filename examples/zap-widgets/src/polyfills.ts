import { Buffer } from 'buffer'

/**
 * `@kyberswap/pancake-liquidity-widgets` depends on `@pancakeswap/sdk`, which
 * pulls in Solana libraries that read the Node `Buffer` global when they load.
 * Browsers don't have it, so it is set here. Import this file before anything
 * that imports the Pancake widget.
 */
const scope = globalThis as { Buffer?: typeof Buffer }
if (!scope.Buffer) scope.Buffer = Buffer
