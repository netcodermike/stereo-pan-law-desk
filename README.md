# Stereo Pan Law Desk

Compare left/right gain and total power for linear and constant-power pan laws and inspect any pan position.

[Open the browser app](https://surfingcoder.com/apps/stereo-pan-law-desk/)

![Running app](docs/demo.webp)

The inputs describe a single mono source distributed equally in phase to left and right speakers. Combined electrical power is L² + R². Acoustic loudness and the level of a coherent mono sum depend on other factors.

[Model reference](https://www.w3.org/TR/webaudio-1.0/#StereoPannerNode)

## Run and verify

From this directory, start the static server with `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/).
Run `node --test` with Node.js 22 or later to check the numerical model.
