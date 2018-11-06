// LINT_TAG 7B7B6A894FC9622A4F002FD88A363E269FA5A31967ED0791571075E7092FDE24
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