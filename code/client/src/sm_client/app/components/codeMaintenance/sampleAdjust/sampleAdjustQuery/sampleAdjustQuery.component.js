// LINT_TAG 8668F3EA35A435DDE1025941CD3E8B2928C9AD8EA65330AAB0B0F5B73F5CF05A
'use strict';
import template from './sampleAdjustQuery.html-modified.js';
import controller from './sampleAdjustQuery.controller';

let sampleAdjustQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sampleAdjustQueryComponent;
