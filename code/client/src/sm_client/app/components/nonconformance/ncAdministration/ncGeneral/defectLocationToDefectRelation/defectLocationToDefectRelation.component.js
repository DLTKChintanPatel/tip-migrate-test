// LINT_TAG 1DE8B03999287F1C8D4AED0549D073B7C3C9DD57E441DC1BEB2BF570AEE17F30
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