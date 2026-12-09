import { defineConfig } from 'vite';

// The app is published to GitHub Pages under a repository subpath
// (<user>.github.io/Sleek3d/), so asset URLs are relative: the same build works
// at the domain root, under a subpath, or on a custom domain.
export default defineConfig({
  base: './',
});
