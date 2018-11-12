// LINT_TAG 64250A768F00145D386C24EE73F0854C0B72193246605D83FFEA9764985BF53
'use strict';

import template from './amProcessToCommonRelation.html!text';
import controller from './amProcessToCommonRelationState.controller';

let amProcessToCommonRelationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amProcessToCommonRelationComponent;