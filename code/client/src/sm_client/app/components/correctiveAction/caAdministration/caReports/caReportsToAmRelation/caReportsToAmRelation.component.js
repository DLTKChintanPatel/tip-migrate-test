// LINT_TAG 74E4A899D0B33E89B037A9B4A903C7A2A033F7BC515F35A92153D0E900AEA258
'use strict';

import template from './caReportsToAmRelation.html-modified.js';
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