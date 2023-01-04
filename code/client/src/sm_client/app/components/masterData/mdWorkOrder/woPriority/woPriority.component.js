// LINT_TAG 1E7B8AE7B2659200C6B9E689BFB8562649046897BF9A958CAB61C6F6B3937627
'use strict';
import controller from './woPriority.controller';
import template from './woPriority.html-modified.js';

let woPriorityComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default woPriorityComponent;
