// LINT_TAG 56B79581CE6DAC477C5E476E10E1EE384E8D4E86C90240EE298E1EC18942243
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