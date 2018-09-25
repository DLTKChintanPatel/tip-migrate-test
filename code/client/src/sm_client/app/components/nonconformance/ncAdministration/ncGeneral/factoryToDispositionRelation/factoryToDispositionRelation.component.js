// LINT_TAG BAB39F0B9D2C36BA0AD192B7D4678748BE50E0A2C5FAD7D4B12A8F592A7FB762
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