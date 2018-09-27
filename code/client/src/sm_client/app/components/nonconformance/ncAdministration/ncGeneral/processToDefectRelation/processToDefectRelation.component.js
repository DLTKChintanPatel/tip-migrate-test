// LINT_TAG 8CA1F240B3CD3EE3DE4F8037D2DC2D34BBC3938CE6C8ACDA150355553BC84FF7
'use strict';
import template from './processToDefectRelation.html!text';
import controller from './processToDefectRelationState.controller';

let processToDefectRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default processToDefectRelationComponent;