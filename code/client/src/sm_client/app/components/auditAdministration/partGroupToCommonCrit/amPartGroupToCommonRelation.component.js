// LINT_TAG 4856E88DC7BA487F0261E2F639654E5201DD75D438B76C44C2011CD69C100E20
'use strict';

import template from './amPartGroupToCommonRelation.html-modified.js';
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