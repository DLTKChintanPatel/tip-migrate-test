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