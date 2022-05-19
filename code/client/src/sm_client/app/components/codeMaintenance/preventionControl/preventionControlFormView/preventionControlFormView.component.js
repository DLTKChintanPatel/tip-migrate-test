// LINT_TAG 5C808F13B33A00A7258A34A7925C1EB0D98224D81CBB7828FE812036EA9128E2
'use strict';
import template from './preventionControlFormView.html-modified.js';
import controller from './preventionControlFormView.controller';

let preventionControlFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default preventionControlFormViewComponent;
