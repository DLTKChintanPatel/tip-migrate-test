'use strict';
import template from './contractToLocationRelation.html-modified.js';
import controller from './contractToLocationRelationState.controller';

let contractToLocationRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default contractToLocationRelationComponent;