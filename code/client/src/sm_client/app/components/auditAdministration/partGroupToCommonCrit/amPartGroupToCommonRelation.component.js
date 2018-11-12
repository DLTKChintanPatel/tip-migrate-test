// LINT_TAG 6E84676011F9C002CF0124EF088233FCEF3586CC434573E54629619DAA8880BD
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