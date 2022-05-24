// LINT_TAG 8BE2D81274B820A93665BCDB4F7818A512D331D6EF184A6F0E19D41F1FBF07C5
'use strict';
import template from './sampleAdjust.html-modified.js';
import controller from './sampleAdjustState.controller';

let sampleAdjustComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sampleAdjustComponent;
