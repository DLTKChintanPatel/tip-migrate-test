// LINT_TAG 7296E32396BCA829DEF9B9F8816C76309F5E8716C9BDE7DFF458E0D7FD53BC24
'use strict';
import template from './charManagementQuery.html-modified.js';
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
