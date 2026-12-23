# Ensulo: release builds

The built files of Ensulo, the 404 page of ripplesfromthewell.org. This repository holds the
release builds only: the source code is not published here.

Each release is a tag, `vX.Y.Z`. The page loads one file from it through jsDelivr, with the
integrity hash of that file, and the browser loads the rest of `dist/` from beside it:

    https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/404@vX.Y.Z/dist/ensulo.js

A tag is never moved or reused, so a version always serves the same bytes.

This commit is v1.0.1:

    https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/404@v1.0.1/dist/ensulo.js
    integrity sha384-B9CpOP+KlEGEtk+wQ04m2NEtTkOhUF5tGnlA8GMTAKdXkSCHWYL8D2Znlny4O3jc

Third-party material and its licences: `THIRD-PARTY-NOTICES.txt`.
