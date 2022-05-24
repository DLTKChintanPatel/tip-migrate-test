// LINT_TAG 9FBD5253ED84ACAE9C82D8BCC6F69BD7F866B5AEFD3AAF8AFE655A3A5CE7F3C2
'use strict';
import template from './surveyApprovalQuery.html-modified.js';
import controller from './surveyApprovalQuery.controller';

let surveyApprovalQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default surveyApprovalQueryComponent;
