// LINT_TAG 2A143FAF77052E99220721E874281F420A236C5634DB1EE6FDF4095F681705C6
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