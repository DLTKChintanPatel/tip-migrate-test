// LINT_TAG 2449F8C5EC89241DBB73CDBABB73F80545EABD04480563B7C454CDF2301EFF3
'use strict';
import template from './contractToProgramRelation.html-modified.js';
import controller from './contractToProgramRelationState.controller';

let contractToProgramRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default contractToProgramRelationComponent;