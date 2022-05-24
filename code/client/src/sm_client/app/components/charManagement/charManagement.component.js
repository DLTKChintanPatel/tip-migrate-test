// LINT_TAG 221A56EF90660AF08A33B6A997735B1F700B410726352576AA3184BEF456BEB5
'use strict';
import template from './charManagement.html-modified.js';
import controller from './charManagementState.controller';

let charManagementComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default charManagementComponent;
