// LINT_TAG 3BB040660B60DD44E7EF79C3D3E1126DA27837BFABE91C1285C631E627BF4BA1
'use strict';
import template from './chToNcRelation.html-modified.js';
import controller from './chToNcRelation.controller';

let chToNcRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chToNcRelationComponent;
