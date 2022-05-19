// LINT_TAG 3F5EB90B949E295DD64100BEAF0C9CF9D8B38E1F99DC07FF6CD5956F10E3919C
'use strict';

import template from './riCommodityToCommonRelation.html-modified.js';
import controller from './riCommodityToCommonRelationState.controller';

let riCommodityToCommonRelationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riCommodityToCommonRelationComponent;