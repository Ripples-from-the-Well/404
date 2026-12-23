# Ensulo: release builds

The built files of Ensulo, the 404 page of ripplesfromthewell.org. This repository holds the
release builds only: the source code is not published here.

Each release is a tag, `vX.Y.Z`. The page loads one file from it through jsDelivr, with the
integrity hash of that file, and the browser loads the rest of `dist/` from beside it:

    https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/404@vX.Y.Z/dist/ensulo.js

A tag is never moved or reused, so a version always serves the same bytes.

This commit is v1.0.6:

    https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/404@v1.0.6/dist/ensulo.js
    integrity sha384-DqvnGZlRXDJLhZm2vedGlEr9Uwqw0j4z1NlaEqALl0v5BNfLd8vx8/JfMuV5Ue/l

Third-party material and its licences: `THIRD-PARTY-NOTICES.txt`.
