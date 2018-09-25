// LINT_TAG B0EF698196907926FEF699BC20BD6262D00B1E61BA14B9EB5B855D9B2E31955F
'use strict';
import template from './factoryToDefectRelation.html!text';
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