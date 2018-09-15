// LINT_TAG 2CA3E7EC01CD19457706C520FBF5B8F7496383A985241751E0C49C43B3A0F922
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