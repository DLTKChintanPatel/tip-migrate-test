// LINT_TAG 73C0E5CDCF13F5523393A33103E668E2CD87CC5F784A76DEABE7FDF7ACE2DBAA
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