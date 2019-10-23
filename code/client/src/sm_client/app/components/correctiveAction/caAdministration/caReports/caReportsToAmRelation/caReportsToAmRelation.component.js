// LINT_TAG FC21EA94EBDD665CEC95550CA9981F26F71EC477CC551C4502D07B01B21BD114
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