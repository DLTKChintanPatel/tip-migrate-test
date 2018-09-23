// LINT_TAG 4705842E578B8D2B184C46F7F15A0E59C9D67F2D3CABFFEA55697014D379FE28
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