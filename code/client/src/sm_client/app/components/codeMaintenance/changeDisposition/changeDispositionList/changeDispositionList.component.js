// LINT_TAG 54BD6F33A680602AA2F6A2123086765BB8A176600D5F0C0FC0533CC24CBA58A9
'use strict';
import template from './changeDispositionList.html-modified.js';
import controller from './changeDispositionList.controller';

let changeDispositionListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default changeDispositionListComponent;
