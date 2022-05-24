'use strict';

import template from './surveyApproval.html-modified.js';
import controller from './surveyApproval.controller';

let surveyApprovalComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default surveyApprovalComponent;
