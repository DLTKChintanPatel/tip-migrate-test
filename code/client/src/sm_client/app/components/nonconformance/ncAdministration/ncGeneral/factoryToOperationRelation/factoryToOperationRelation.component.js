// LINT_TAG 92D04AFD678E38D9DBFB9C8374C27F247FB99AC74ADAB50CAA96BB4C0F1F890D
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