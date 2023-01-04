// LINT_TAG E2BBC419232A33208B6677B9CA29783909FF77219306783BE895C1E1C37D1023
'use strict';
import template from './charManagementList.html-modified.js';
import controller from './charManagementList.controller';

let charManagementListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default charManagementListComponent;
