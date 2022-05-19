// LINT_TAG 67DC31D41FD027699B23DE2960C63E64E320483C2728B77C97E9A417CAA80A06
'use strict';

import template from './rskLoginIdRelation.html-modified.js';
import controller from './rskLoginIdRelation.controller';

let rskLoginIdRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskLoginIdRelationComponent;
