// LINT_TAG 38B5F41CE1DDCC1FAD3A8D9D7673EB62423020E734865DF15C021CA795DCBB8D
'use strict';
import template from './factoryToDefectRelation.html!text';
import controller from './factoryToDefectRelationState.controller';

let factoryToDefectRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default factoryToDefectRelationComponent;