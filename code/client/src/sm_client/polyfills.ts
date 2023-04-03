import 'core-js/es/reflect';
import 'core-js/stable/reflect';
import 'core-js/features/reflect';
import 'zone.js';
import 'reflect-metadata';
import 'core-js/es/array';
import 'core-js/es/string';
import 'core-js/es/promise';
import 'core-js/es/regexp';
import 'core-js/web/dom-collections';
import "@uirouter/angularjs/release/stateEvents";

(window as any).process = {
    env: { DEBUG: undefined },
  };