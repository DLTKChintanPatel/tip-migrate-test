// LINT_TAG A83270CA39FA51E7D6391EE49C8BEBA676CBEABE252AFE191671BF4A236F02DC
'use strict';
import template from './factoryToOperationRelation.html!text';
import controller from './factoryToOperationRelationState.controller';

let factoryToOperationRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default factoryToOperationRelationComponent;