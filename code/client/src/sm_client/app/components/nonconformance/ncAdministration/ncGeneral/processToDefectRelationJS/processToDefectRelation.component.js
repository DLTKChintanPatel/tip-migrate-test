// LINT_TAG 66F3C132D1F9B257D73FCB0208CF92F8EB4A3F5BFEC871E0AD0A1D681D55F0C1
'use strict';
import template from './processToDefectRelation.html-modified.js';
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