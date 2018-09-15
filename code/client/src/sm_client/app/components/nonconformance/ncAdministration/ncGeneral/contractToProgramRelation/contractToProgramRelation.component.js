// LINT_TAG C0D44D5F8E843A525352C71B03D8A3BC7E32DEE3293C28ED6668D8004E623114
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