// LINT_TAG 54BD6F33A680602AA2F6A2123086765BB8A176600D5F0C0FC0533CC24CBA58A9
'use strict';
import template from './changeClassificationList.html-modified.js';
import controller from './changeClassificationList.controller';

let changeClassificationListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default changeClassificationListComponent;
