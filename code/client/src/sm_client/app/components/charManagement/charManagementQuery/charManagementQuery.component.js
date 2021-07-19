// LINT_TAG 4698C37EC873019D1F831D91C48E7032F2BB91D2A61B2220CD47ACC65534D9F7
'use strict';
import template from './charManagementQuery.html!text';
import controller from './charManagementQuery.controller';

let charManagementQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default charManagementQueryComponent;
