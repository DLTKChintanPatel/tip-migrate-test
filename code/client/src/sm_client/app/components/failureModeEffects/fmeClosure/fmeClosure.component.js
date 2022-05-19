// LINT_TAG E44AD9A31F10C0E66EB8A2DB6F2BDB99AFFB332C8789560230E9DA60D56E6F15
'use strict';
import template from './fmeClosure.html-modified.js';
import controller from './fmeClosure.controller';

let fmeClosureComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeClosureComponent;
