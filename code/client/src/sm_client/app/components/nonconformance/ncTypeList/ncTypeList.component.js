'use strict';
import template from './ncTypeList.html-modified.js';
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
