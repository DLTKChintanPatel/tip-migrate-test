// LINT_TAG E4E0782635D8D9D08FA2860D0FFA553F62AD31691F55578B33EF45F7B42098B8
'use strict';

import template from './sfeLoginIdRelation.html-modified.js';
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