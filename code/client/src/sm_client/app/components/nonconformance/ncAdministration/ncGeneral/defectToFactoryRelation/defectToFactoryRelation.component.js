'use strict';
import template from './defectToFactoryRelation.html';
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