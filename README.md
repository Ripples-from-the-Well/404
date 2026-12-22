# Ensulo: release builds

The built files of Ensulo, the 404 page of ripplesfromthewell.org. This repository holds the
release builds only: the source code is not published here.

Each release is a tag, `vX.Y.Z`. The page loads one file from it through jsDelivr, with the
integrity hash of that file, and the browser loads the rest of `dist/` from beside it:

    https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/404@vX.Y.Z/dist/ensulo.js

A tag is never moved or reused, so a version always serves the same bytes.

This commit is v0.9.26:

    https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/404@v0.9.26/dist/ensulo.js
    integrity sha384-Pj4lYkyOdL4P5bkJyMuQYVgSl8QyhG8W+B8Cn3ZUwmPPuaFJ7Q4CJZz2UDyV9DaL

Third-party material and its licences: `THIRD-PARTY-NOTICES.txt`.
