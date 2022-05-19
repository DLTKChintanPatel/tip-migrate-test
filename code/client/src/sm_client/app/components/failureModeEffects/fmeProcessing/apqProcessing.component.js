// LINT_TAG EEA7EBF78A1C7A41ED1061FD74A00AD2E9EB9AB900293EB1A5FDD9C07F94EFDD
'use strict';
import template from './fmeProcessing.html-modified.js';
import controller from './fmeProcessing.controller';

let fmeProcessingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeProcessingComponent;
