// LINT_TAG C42BFDA376103E3904A1E680AA998A6589FBA73B9B37328D205B7C2C720AD0B9
'use strict';
import template from './factoryToDispositionRelation.html-modified.js';
import controller from './factoryToDispositionRelationState.controller';

let factoryToDispositionRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default factoryToDispositionRelationComponent;