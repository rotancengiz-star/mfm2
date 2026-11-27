/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-25613826'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "e359a6c4cf8c261b331f736a86205055"
  }, {
    "url": "pwa-512x512.png",
    "revision": "eeb4194f7387afc9f342f659f319adcf"
  }, {
    "url": "pwa-192x192.png",
    "revision": "3e3207c17d9f253ab95967191eebb43b"
  }, {
    "url": "index.html",
    "revision": "fb8a8db92d1cf16475df268dd729fe4c"
  }, {
    "url": "icon.svg",
    "revision": "470fcc0a05c4e9f68c2fb32fddca37ca"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "60b9dfdb56dee0c99618ac8b612be61d"
  }, {
    "url": "src/assets/images/mfm_stadium_hero_1795574389955.jpg",
    "revision": "0ce8ee8104dff5e0ad0d06f06fea79e5"
  }, {
    "url": "src/assets/images/mfm_club_crest_1795574389693.jpg",
    "revision": "3c8ff3ead2355ea1b479fe6c2664bfff"
  }, {
    "url": "src/assets/images/landmark_sanliurfa_1795808976696.jpg",
    "revision": "277de514f6fbfc0d125843f8020383c6"
  }, {
    "url": "src/assets/images/landmark_mardin_1795808975928.jpg",
    "revision": "f28e4caadac4600ed7f66cdfb375fc7d"
  }, {
    "url": "src/assets/images/landmark_malatya_1795808977342.jpg",
    "revision": "0c9ed54cac001abd0218c3f71672accf"
  }, {
    "url": "src/assets/images/landmark_gaziantep_1795808977133.jpg",
    "revision": "3654e1483d09d67f7fefd0a2e625d0f7"
  }, {
    "url": "src/assets/images/landmark_diyarbakir_1795808976320.jpg",
    "revision": "d00401536d4213aded1a9596f9c54b4b"
  }, {
    "url": "src/assets/images/landmark_batman_1795808976307.jpg",
    "revision": "16377c7d266b351f8425ee714572d451"
  }, {
    "url": "assets/index-lc98jcSE.css",
    "revision": null
  }, {
    "url": "assets/index-DK-JdQ-7.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "60b9dfdb56dee0c99618ac8b612be61d"
  }, {
    "url": "icon.svg",
    "revision": "470fcc0a05c4e9f68c2fb32fddca37ca"
  }, {
    "url": "pwa-192x192.png",
    "revision": "3e3207c17d9f253ab95967191eebb43b"
  }, {
    "url": "pwa-512x512.png",
    "revision": "eeb4194f7387afc9f342f659f319adcf"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "e359a6c4cf8c261b331f736a86205055"
  }, {
    "url": "manifest.webmanifest",
    "revision": "87888ef995e89ca354fcc5f75cd03a43"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(({
    url
  }) => url.pathname.startsWith("/src/assets/"), new workbox.CacheFirst({
    "cacheName": "mfm-assets-v1",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 60,
      maxAgeSeconds: 2592000
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "mfm-google-fonts-v1",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 20,
      maxAgeSeconds: 31536000
    })]
  }), 'GET');

}));
