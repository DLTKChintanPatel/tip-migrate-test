// LINT_TAG FE2970B8308FCF4F2524C4BDD0B61CC1F904A89CA1374CF8FB019AC19DE43AA
'use strict';
import template from './preventionControlQuery.html-modified.js';
import controller from './preventionControlQuery.controller';

let preventionControlQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default preventionControlQueryComponent;
