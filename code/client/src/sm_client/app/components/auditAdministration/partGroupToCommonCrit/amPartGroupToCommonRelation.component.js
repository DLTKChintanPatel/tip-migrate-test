// LINT_TAG CD4745C9F1C47E0671EB0CAB6AD6B751F5C9EDD6B1C47F8F87D2E89D5C1D471E
'use strict';

import template from './amPartGroupToCommonRelation.html!text';
import controller from './amPartGroupToCommonRelationState.controller';

let amPartGroupToCommonRelationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amPartGroupToCommonRelationComponent;