// LINT_TAG 492938ABAFEB01CC61A7A8D18DC9C33F39CCCA29D4D847DC04F0DDA043CC298D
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