// LINT_TAG 6DCE6BCE041C6A9B711561DE0D45FBA435C410EF38FB119B9ECF947C55CB7E9A
'use strict';
import template from './charManagementFormView.html!text';
import controller from './charManagementFormView.controller';

let charManagementFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default charManagementFormViewComponent;
