// LINT_TAG 79FB169FB99FF029581A496365F5954674F462A7CB5CD7D7431E86B098BEF7
'use strict';
import template from './chProductComplaint.html-modified.js';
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