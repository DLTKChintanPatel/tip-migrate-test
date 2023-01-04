'use strict';

import template from './partGroupToCommonRelation.html-modified.js';
import controller from './partGroupToCommonRelationState.controller';

let partGroupToCommonRelationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default partGroupToCommonRelationComponent;