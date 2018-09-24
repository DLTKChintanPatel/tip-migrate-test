// LINT_TAG 8F4F8D7BE2AED339A3D55A020A96682093C588C2FFF7827BCBA4C742C4F1BDE9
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