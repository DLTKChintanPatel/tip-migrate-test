// LINT_TAG AE7753CCD5FCEF91B1CBDE260C480E38E73A21C6ABF961ECF8001137C4F2A714
'use strict';
import template from './factoryToOperationRelation.html-modified.js';
import controller from './factoryToOperationRelationState.controller';

let factoryToOperationRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default factoryToOperationRelationComponent;