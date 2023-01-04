// LINT_TAG F1DA38370ABA7572658FC674AF968B99D1EACFF6F0EAC52BA61D3A7E36A9012A
'use strict';
import template from './sampleMethodToSampleSizeFormView.html-modified.js';
import controller from './sampleMethodToSampleSizeFormView.controller';

let sampleMethodToSampleSizeFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sampleMethodToSampleSizeFormViewComponent;
