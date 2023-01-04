// LINT_TAG 67AECE62EB5A48837B0F0F17501D77B6C1BEAF02BC3864CCA8C6704CE349697
'use strict';
import template from './eventsPartNumberRelation.html-modified.js';
import controller from './eventsPartNumberRelation.controller';

let eventsPartNumberRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default eventsPartNumberRelationComponent;
