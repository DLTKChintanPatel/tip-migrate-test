// LINT_TAG 83FAEE38C0035A18AF7A6AF19F1748212E4290BB3401D5AB705F23C9F2972DE3
'use strict';
import template from './contractToProgramRelation.html!text';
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