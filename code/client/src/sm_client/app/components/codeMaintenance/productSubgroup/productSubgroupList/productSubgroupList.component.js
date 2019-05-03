// LINT_TAG BC8B3843AE6892B4E7C8D815D849DC636C41D70AD35EDCC4E139002E59D7543D
'use strict';
import template from './productSubgroupList.html!text';
import controller from './productSubgroupList.controller';

let productSubgroupListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productSubgroupListComponent;
