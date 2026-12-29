# CSV Column Count

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/yyyu07/makefun-csv-count-1229a/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/yyyu07/makefun-csv-count-1229a/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Entry for the [bounty on make.fun](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).

Counts CSV fields per line. Fields are separated by commas outside
double-quoted sections; a double-quote opens a quoted section until the
next double-quote, and a doubled double-quote inside a quoted section is
one literal quote. Field count is `1 + outside-quote commas`; an empty
line has 1 field. One decimal count is written per input line, in order.

Implemented as a fast byte-level scan in TypeScript (Node 22, no
dependencies), handling empty files, trailing/no trailing newline, CRLF,
unterminated quotes, mid-field quotes, and doubled quotes at line end.

## Run

```sh
node main.ts <input> <output>
```

With no arguments, it reads every `/input/*.in` and writes
`/output/<name>.out` (creating `/output` if needed).

## License

MIT
