// LINT_TAG 282F06EA92EFE1E86FB6053E6D09BD46DF08115F5D531A153C350122824C0D7
'use strict';
import template from './receivingInspection.html-modified.js';
import controller from './receivingInspectionState.controller';

let receivingInspectionComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default receivingInspectionComponent;