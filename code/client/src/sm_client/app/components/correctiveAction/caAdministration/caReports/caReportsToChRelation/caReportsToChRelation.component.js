// LINT_TAG CDFDAEEAEC17E0CA934B6DDE9355EE86E2C97C9CFD60B1ACC21A370F82A3577
'use strict';

import template from './caReportsToChRelation.html-modified.js';
import controller from './caReportsToChRelation.controller';

let caReportsToChRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsToChRelationComponent;