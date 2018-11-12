// LINT_TAG 4FCEF76D592CD6CDEB39EF19B5DADB96778DDF05868C00F08B671567ED5DB26F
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