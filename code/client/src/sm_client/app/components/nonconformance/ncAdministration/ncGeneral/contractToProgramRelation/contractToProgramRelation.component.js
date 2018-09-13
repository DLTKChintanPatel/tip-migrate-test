// LINT_TAG 47952A51F6856C72E6C07A2D55EC11B6E4C16AF2BCB8F143A1271847E0D06648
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