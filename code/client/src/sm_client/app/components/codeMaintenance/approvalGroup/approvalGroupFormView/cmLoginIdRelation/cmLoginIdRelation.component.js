// LINT_TAG 568C70A408568FC120835A86AF35DBF9F001629AE9D9603C8FC5B24A34705FBA
'use strict';

import template from './cmLoginIdRelation.html!text';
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
