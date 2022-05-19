// LINT_TAG 3CA352688ABB046FB5BA3046B83D3716A36119E14B4B8CB27ABF54F7C9D70158
'use strict';

import template from './assetFamilyList.html-modified.js';
import controller from './assetFamilyList.controller';

let assetFamilyListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetFamilyListComponent;
