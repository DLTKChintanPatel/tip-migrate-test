// LINT_TAG D67532C19DB9377237DBF2F9F14B1E29F91554FE8638BD33C2DA4CB83F0E1753
'use strict';

import template from './amAuditTypeToCommonRelation.html!text';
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