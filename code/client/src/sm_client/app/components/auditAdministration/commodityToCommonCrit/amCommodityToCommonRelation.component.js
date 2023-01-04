// LINT_TAG 70AF46076D40185289AEFCB3419A762E3E91D6CFF8BEC14E79426CC04F4B2C3E
'use strict';

import template from './amCommodityToCommonRelation.html-modified.js';
import controller from './amCommodityToCommonRelationState.controller';

let amCommodityToCommonRelationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amCommodityToCommonRelationComponent;