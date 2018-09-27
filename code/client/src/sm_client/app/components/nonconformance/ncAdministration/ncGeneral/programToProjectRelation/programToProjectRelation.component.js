// LINT_TAG F1023F0BBF68A007054F5351D2FA1311A16C82BBDF49D4F6ED1667F59D1ADD09
'use strict';
import template from './programToProjectRelation.html!text';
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