// LINT_TAG 36DC440A2C8AC710D4851C7ECD574A71FAE7EF233A0B388B23F8E6296B8B1BC0
'use strict';

import template from './caReportsToAmRelation.html!text';
import controller from './caReportsToAmRelation.controller';

let caReportsToAmRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsToAmRelationComponent;