// LINT_TAG D4FF4C12344D064F5F2BA28AF9F8D25A8570FA72FAF67EFFA253B3351F999D2F
'use strict';
import template from './charManagementList.html!text';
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
