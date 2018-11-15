// LINT_TAG 179F51F91C40122F5811A23F6B1F6317B66E01C7FC30A0E07D224A376AD1A805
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