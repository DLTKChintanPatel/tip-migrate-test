// LINT_TAG CA0F8C448ADF992455468A3CF952CD498E4F82441A38BAD4AF7E6346E119E77C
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