// LINT_TAG D4EF565662FEAB123E85B6EC3D28941A35A6E8AA05732DAF5C21BE7DA768D7BD
'use strict';

import template from './riClauseToCommonRelation.html-modified.js';
import controller from './riClauseToCommonRelationState.controller';

let riClauseToCommonRelationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riClauseToCommonRelationComponent;