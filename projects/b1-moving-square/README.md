# B1: the moving square (benchmark)

The HyperFrames comparison's first reference video, rebuilt natively from `~/gitp/hyperframes-playground/moving-square`: a square with "Hello World" slides right and back twice (cubic in-out, 1 s a trip), then a star pops in at 4 s and spins and grows.

Look at: the square and its label are two clips with the same `x` keyframes (Rio has no groups yet, so moving one means moving both); the star's pop uses `out` because Rio has no `back` ease. Used for the edit test E1–E8 in `docs/benchmarks/` of riocomposer.
