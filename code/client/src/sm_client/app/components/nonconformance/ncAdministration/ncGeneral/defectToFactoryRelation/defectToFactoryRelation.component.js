'use strict';
import template from './defectToFactoryRelation.html-modified.js';
import controller from './defectToFactoryRelationState.controller';

let defectToFactoryRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default defectToFactoryRelationComponent;