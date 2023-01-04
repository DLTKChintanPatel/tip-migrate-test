// LINT_TAG F4FAA03EC8B73D3A4AA500F680224CE4E4239FB48843A5DD660B1FDF6F2573FA
'use strict';

import template from './cmLoginIdRelation.html-modified.js';
import controller from './cmLoginIdRelation.controller';

let cmLoginIdRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmLoginIdRelationComponent;
