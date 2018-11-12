// LINT_TAG F81863893CFD541E42A00CF6F7ADA3C29F9F62EC156B2196CC8F772591D4D51C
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