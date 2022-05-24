// LINT_TAG 2FB88EBB740C0A34112DDDDF027E16B6CF2E7D368F2FA883845225E8C56B6968
'use strict';

import template from './riFaiQuery.html-modified.js';
import controller from './riFaiQuery.controller';

let riFaiQueryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riFaiQueryComponent;
