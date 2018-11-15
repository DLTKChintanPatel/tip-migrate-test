// LINT_TAG CB88081FF528E59F529A9482730D7D931AE4A158A14A75A5555F4EBDC6375D2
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