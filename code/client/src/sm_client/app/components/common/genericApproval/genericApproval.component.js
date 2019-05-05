// LINT_TAG 27AD5F2BD2F0DE182608192C89AEF6AE0BBC92AD4E9A9C6C2A9A7ACDDA9EEAAA
'use strict';
import template from './genericApproval.html!text';
import controller from './genericApproval.controller';

let gaApprovalsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            true,
        "bindToController": true
    };
};

export default gaApprovalsComponent;