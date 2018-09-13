// LINT_TAG B4A1E4FF9BA0755F17F4097C9AAB323B405E93C66886CD65FF7635D78D1EC32A
'use strict';
import template from './defectLocationToDefectRelation.html!text';
import controller from './defectLocationToDefectRelationState.controller';

let defectLocationToDefectRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default defectLocationToDefectRelationComponent;