// LINT_TAG 4D1A546359570572CAAA24387486EEBC680B9467A830E06F4256B85F9587EE96
'use strict';

import template from './riFaiQuery.html!text';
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
