# Algorithms, step by step

**Live site: [keshujiang.github.io/algorithms-step-by-step](https://keshujiang.github.io/algorithms-step-by-step/index.html)**

Interactive, animated walk-throughs of classic LeetCode problems. Each problem page steps through the Python solution line by line and shows the data structure changing as the code runs.

Everything is plain HTML, CSS, and JavaScript. There is no build step and no dependencies (fonts load from Google Fonts).

## Running it

Visit the [live site](https://keshujiang.github.io/algorithms-step-by-step/index.html), or open `index.html` in a browser. To serve it locally instead:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Available animations

| # | Problem | Category | Page |
|---|---------|----------|------|
| 455 | Assign Cookies | Greedy | `problems/455-assign-cookies.html` |
| 56 | Merge Intervals | Greedy | `problems/56-merge-intervals.html` |

The sidebar lists the full curriculum: arrays, linked lists, hash tables, strings, two pointers, stack and queue, binary trees, backtracking, greedy, dynamic programming, monotonic stack, and graphs. Problems without an animation yet are greyed out.

## Using a problem page

- **Play / Back / Next / Reset** move through the steps. The speed menu sets playback to 0.5×, 1×, or 2×.
- The code panel highlights the line that is running, and the state panel shows the current variable values.
- Type your own input and click **Run**, or pick one of the presets.
- **Open on LeetCode ↗** links to the original problem.

## Project structure

```
index.html            Landing page; builds cards from the registered problems
assets/
  nav.js              Shared sidebar: problem catalog, LeetCode slugs, page registry
  style.css           Shared styles
problems/
  <id>-<name>.html    One self-contained animation per problem
assign-cookies.html   Original standalone version of 455 (not linked from the site)
```

## Adding a problem

1. Copy an existing page in `problems/` to `problems/<id>-<name>.html`.
2. Set `window.PROBLEM_ID` to the problem's id (it must match an `id` in `CATEGORIES` in `assets/nav.js`).
3. Write the solution code, the template, and a step generator. Keep the generator pure (no DOM access), like `buildMergeSteps` in `56-merge-intervals.html`, so it is easy to test.
4. Call `Algo.finish()` once the demo is mounted. It sets the page title and adds the LeetCode link.
5. Register the page in `FILES` in `assets/nav.js`:
   ```js
   const FILES={
     '455':'problems/455-assign-cookies.html',
     '56':'problems/56-merge-intervals.html',
     '<id>':'problems/<id>-<name>.html'
   };
   ```

The sidebar and the landing page pick up the new problem automatically.

To link to a different LeetCode site (for example leetcode.cn), change `LC_BASE` in `assets/nav.js`.
