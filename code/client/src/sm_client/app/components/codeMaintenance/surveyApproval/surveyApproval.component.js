'use strict';

import template from './surveyApproval.html!text';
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
