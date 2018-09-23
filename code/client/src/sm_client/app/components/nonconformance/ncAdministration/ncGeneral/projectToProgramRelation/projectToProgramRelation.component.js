// LINT_TAG 5DF6202D0A8029ACD50B2FBC46FBC629E76789F2A8EA165C038D57080A618320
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