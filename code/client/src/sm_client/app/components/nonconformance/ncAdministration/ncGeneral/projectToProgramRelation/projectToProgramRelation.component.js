// LINT_TAG 1C7B4A41DA2D2AB2B31C4C7100A82DF6926D31BE0AE5B5603B7C15DE03375013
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