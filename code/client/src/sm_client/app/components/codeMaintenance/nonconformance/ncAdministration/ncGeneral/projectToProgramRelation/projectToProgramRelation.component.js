// LINT_TAG D90DA36A3FA6BE42FBE0ED1A0C86530C7D957E944072B66DA93AA7623AD4C9A0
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