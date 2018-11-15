// LINT_TAG 65EBE7749EC5FAF344D7749A1A3A77A8D5E90E9BF993612014C5DED559ADDCD6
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