// LINT_TAG 15E881873E789B366492A40700403A46D64BBD3BD5A6A17CE3708E0C8CD202F1
'use strict';
import template from './repairOrder.html-modified.js';
import controller from './repairOrderState.controller';

let repairOrderComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default repairOrderComponent;