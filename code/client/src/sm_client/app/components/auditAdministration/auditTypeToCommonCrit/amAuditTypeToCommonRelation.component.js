// LINT_TAG 9416DD333D692A5E7C30D6D3432D63317C0DD36EAB8989FB1BEFDBF1E4ED42EF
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