// LINT_TAG DC6FBCB59583C85FEFDAC7184155012021B7C0041EDCF9F8DDFDF6F80A834033
'use strict';
import template from './programToProjectRelation.html-modified.js';
import controller from './programToProjectRelationState.controller';

let programToProjectRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default programToProjectRelationComponent;