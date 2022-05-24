// LINT_TAG 4E8738119FA49C78877F2077C8E0BE19229C650BE96B9ED2C26BDB14ACB12800
'use strict';

import template from './apqTypeRelApprovalGroup.html-modified.js';
import controller from './apqTypeRelApprovalGroup.controller';

let apqTypeRelApprovalGroupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqTypeRelApprovalGroupComponent;