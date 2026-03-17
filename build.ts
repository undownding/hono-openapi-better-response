import { build } from 'tsdown'

await build({
  entry: ['./lib/index.ts'],
  format: ['esm', 'cjs'],
  outDir: './dist',
  dts: true,
  unbundle: false,
  deps: {
    skipNodeModulesBundle: true,
  },
})
