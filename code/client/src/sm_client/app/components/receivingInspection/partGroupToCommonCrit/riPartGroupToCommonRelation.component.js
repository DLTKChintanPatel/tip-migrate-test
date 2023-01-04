// LINT_TAG FABD02355EF19DC0137E9EE9AE10E69ED7E22CDE6F29F1061DCE5307646BE904
'use strict';

import template from './riPartGroupToCommonRelation.html-modified.js';
import controller from './riPartGroupToCommonRelationState.controller';

let riPartGroupToCommonRelationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riPartGroupToCommonRelationComponent;