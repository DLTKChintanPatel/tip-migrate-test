// LINT_TAG B80784E73EF10CD58B1E0ACBCF2B5A34B7AE890E52C64808D518289E1F0A222E
'use strict';

import template from './amCommodityToCommonRelation.html!text';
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