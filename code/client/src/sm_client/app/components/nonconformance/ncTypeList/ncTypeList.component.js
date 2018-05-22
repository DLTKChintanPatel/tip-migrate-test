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
