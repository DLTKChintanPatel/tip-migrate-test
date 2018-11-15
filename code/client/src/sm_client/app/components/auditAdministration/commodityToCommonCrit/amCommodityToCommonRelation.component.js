// LINT_TAG 9F5CD0AA37D12753E58E4F1E7A7D747BCA24A1CE05A1D77442351DE7DB18722F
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