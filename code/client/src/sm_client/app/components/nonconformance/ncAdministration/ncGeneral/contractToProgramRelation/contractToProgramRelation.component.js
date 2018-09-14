// LINT_TAG 906B34C75A9CD81523E0CEB8723BA50FBC83D77BA55E51FDE524C2AF700B9FD5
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