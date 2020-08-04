// LINT_TAG 2F274C9FBEA13E807E761B35E314CBEA7324269EF567D294AFEB413AFD33982
'use strict';
import template from './chProductComplaint.html!text';
import controller from './chProductComplaint.controller';

let chProductComplaintComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chProductComplaintComponent;