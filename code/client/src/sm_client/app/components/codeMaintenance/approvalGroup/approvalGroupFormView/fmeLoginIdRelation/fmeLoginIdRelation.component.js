// LINT_TAG B11480381A21990453A0A1375B0F8CCD2755767B387C269A3AD26F8E379234EB
'use strict';

import template from './fmeLoginIdRelation.html-modified.js';
import controller from './fmeLoginIdRelation.controller';

let fmeLoginIdRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeLoginIdRelationComponent;
