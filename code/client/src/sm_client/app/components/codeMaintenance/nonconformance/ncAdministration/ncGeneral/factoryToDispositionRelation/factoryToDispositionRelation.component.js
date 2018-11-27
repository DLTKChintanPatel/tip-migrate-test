// LINT_TAG 7C2A504377C3A4DDF709392F0E99F4B8056E40394C0A5AB3286987E21B644A43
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