// LINT_TAG 8C4051B14284DB82C497EB3F9D1453B62D0B4F635CCF539316D66C2B49F22576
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