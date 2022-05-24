// LINT_TAG E3DCCE89BCBEB89C4A24F79C05C571A454A43D00425D734E702DD15A83529D8
'use strict';

import template from './caReportsToNcRelation.html-modified.js';
import controller from './caReportsToNcRelation.controller';

let caReportsToNcRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsToNcRelationComponent;