// LINT_TAG C435D5C8F2C2BEF5824B5621A7FBA165FFBE3F6D7657A04300FF802DD63509B3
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