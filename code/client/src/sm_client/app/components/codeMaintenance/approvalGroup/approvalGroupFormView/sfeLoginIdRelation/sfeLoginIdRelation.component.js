// LINT_TAG 34658FC0F6A92D5A4DF5B161B57F8D41A01D8ACD087996135588412370045D5B
'use strict';

import template from './sfeLoginIdRelation.html!text';
import controller from './sfeLoginIdRelation.controller';

let sfeLoginIdRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sfeLoginIdRelationComponent;