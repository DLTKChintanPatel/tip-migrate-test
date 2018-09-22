// LINT_TAG 26EBC954FE91829051F3959852E6D9BF22C2F039F5DFBBDEF7F26D4D433BE745
'use strict';
import template from './programToProjectRelation.html!text';
import controller from './programToProjectRelationState.controller';

let programToProjectRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default programToProjectRelationComponent;