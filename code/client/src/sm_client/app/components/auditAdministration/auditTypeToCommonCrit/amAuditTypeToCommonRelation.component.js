// LINT_TAG 3EE0DE76C6EDA9FDA62BBE2C09EAF18273936743BE0D44C18F7109583DE66CEA
'use strict';

import template from './amAuditTypeToCommonRelation.html-modified.js';
import controller from './amAuditTypeToCommonRelationState.controller';

let amAuditTypeToCommonRelationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amAuditTypeToCommonRelationComponent;