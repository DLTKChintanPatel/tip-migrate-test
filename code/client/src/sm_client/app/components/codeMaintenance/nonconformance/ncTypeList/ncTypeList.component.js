// LINT_TAG E971AA95241092002CF164A81FF967DBD631EF624385017B34D950DE211416AD
'use strict';
import template from './ncTypeList.html!text';
import controller from './ncTypeList.controller';

let ncTypeListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncTypeListComponent;
