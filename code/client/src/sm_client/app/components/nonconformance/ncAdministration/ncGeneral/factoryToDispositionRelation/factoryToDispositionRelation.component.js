// LINT_TAG FE1F8BA33657FFA09F9D561F9914086D1F383EB97B4BB447860A12B3144A89F2
'use strict';
import template from './factoryToDispositionRelation.html!text';
import controller from './factoryToDispositionRelationState.controller';

let factoryToDispositionRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default factoryToDispositionRelationComponent;