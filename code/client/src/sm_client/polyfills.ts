import 'core-js/es/reflect';
import 'core-js/stable/reflect';
import 'core-js/features/reflect';
import 'zone.js';
import 'reflect-metadata';
import "@uirouter/angularjs/release/stateEvents";

(window as any).process = {
    env: { DEBUG: undefined },
  };