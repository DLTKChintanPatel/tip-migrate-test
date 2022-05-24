// LINT_TAG FDA52FF984AFA6FA0B59FFBBF7F79EEB957DD947F2719F3E33E4131005B4A9E4
'use strict';
import template from './changeClassification.html-modified.js';
import controller from './changeClassificationState.controller';

let changeClassificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default changeClassificationComponent;