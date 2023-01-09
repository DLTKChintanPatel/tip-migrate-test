// LINT_TAG 720694421B15F019FE688B67FBC9F8E0F209DF6367611049572CF0F47B282063
'use strict';
import template from './maintainence.html-modified.js';
import controller from './maintainence.controller';

let maintainenceComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default maintainenceComponent;