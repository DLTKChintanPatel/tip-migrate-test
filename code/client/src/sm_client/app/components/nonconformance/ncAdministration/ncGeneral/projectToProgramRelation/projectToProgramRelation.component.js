// LINT_TAG ACBC8DA804795396F607E32A10B9D5EBD1F6AFDFF627C87D6665D082F7B5CC29
'use strict';
import template from './projectToProgramRelation.html!text';
import controller from './projectToProgramRelationState.controller';

let projectToProgramRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default projectToProgramRelationComponent;