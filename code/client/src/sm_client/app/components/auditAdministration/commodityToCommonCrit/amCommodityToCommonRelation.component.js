// LINT_TAG 7B7B6A894FC9622A4F002FD88A363E269FA5A31967ED0791571075E7092FDE24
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