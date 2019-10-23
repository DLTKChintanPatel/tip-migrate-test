// LINT_TAG 8A05D3FFE3F2EE2E0F7C32D2604E040B0FB99CB608559B8AE2BEA8DD48BD5E0C
'use strict';

import template from './caReportsToChRelation.html!text';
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