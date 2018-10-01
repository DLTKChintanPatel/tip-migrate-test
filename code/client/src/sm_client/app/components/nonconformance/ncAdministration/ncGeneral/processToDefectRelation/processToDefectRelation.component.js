// LINT_TAG 10DAB45C962C65BF0AD93B76C497D7365BB80C81D8B0E0625A05460E79ECCC00
'use strict';
import template from './processToDefectRelation.html!text';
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