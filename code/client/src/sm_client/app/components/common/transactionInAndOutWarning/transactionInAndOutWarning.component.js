// LINT_TAG C1DB3B7DC745DFC0FFEFCE3A818A88947F97DD4AA5269BF0C60904871CF6F4E2
'use strict';
import template from './transactionInAndOutWarning.html-modified.js';
import controller from './transactionInAndOutWarning.controller';

let transactionInAndOutWarningComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default transactionInAndOutWarningComponent;