// LINT_TAG D7257C09B657327D41EEFB5B8CC51CD61D7CE9086FE8BD513B34AD6394AD65D8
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