// LINT_TAG C0533AAEB12C8857921615D10F7424F3E820ED4742A1E0999B870414B3CE30B2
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