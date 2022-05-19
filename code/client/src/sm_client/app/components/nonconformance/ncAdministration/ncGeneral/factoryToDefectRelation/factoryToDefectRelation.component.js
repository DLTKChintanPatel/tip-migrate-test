// LINT_TAG 6BFF92199D4C0A979DCFD5CAF1BC3EA6A06C014F2241C29DFBE14676517E0AEF
'use strict';
import template from './factoryToDefectRelation.html-modified.js';
import controller from './factoryToDefectRelationState.controller';

let factoryToDefectRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default factoryToDefectRelationComponent;