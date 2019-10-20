// LINT_TAG FF2A4719EC4555FAA289A3E1CE5E58CA5F66A20A571C9263D92CE9691430FCEE
'use strict';

import template from './caReportsToNcRelation.html!text';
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