// LINT_TAG 22EABDC0DD4A902060DC0B3E4B6F880F0F244A88E3EB1532F1FD3D56A8B53DBB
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
