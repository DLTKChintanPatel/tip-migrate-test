// LINT_TAG EFFE4C83A4866796019BC9EC7E952BA9E284D616EB7C905E66745B8DAD87DD10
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