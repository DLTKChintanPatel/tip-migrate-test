// LINT_TAG 1603961095B8E5DEA20D65436839CCECE53C07E8E851DC3E53400D0DCB62CA63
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