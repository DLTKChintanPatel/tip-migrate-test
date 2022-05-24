// LINT_TAG 5FA7F07640806BC71ACAE060DD030EB994A05CF69EE693297FCFC934F2150AF2
'use strict';
import template from './chToCaRelation.html-modified.js';
import controller from './chToCaRelation.controller';

let chToCaRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chToCaRelationComponent;
