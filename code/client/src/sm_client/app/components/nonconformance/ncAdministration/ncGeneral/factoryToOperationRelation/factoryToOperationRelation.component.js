// LINT_TAG 84AD46C19E73A8E0DA50C6E7B999A90DCA394025E0EB58815CB09113A2CD0887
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