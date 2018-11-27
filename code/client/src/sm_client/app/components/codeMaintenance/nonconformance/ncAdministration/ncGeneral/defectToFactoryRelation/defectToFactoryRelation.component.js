// LINT_TAG B23562BFBD2BF04B085C7846D46F9D458BC94FB67BCF6CE83C957531F88F1562
'use strict';
import template from './defectToFactoryRelation.html!text';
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