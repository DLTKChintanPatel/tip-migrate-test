// LINT_TAG D29594AC824B39323BE353F72E40C4BCED8983EBD89ECFD682DC177DB11A076B
'use strict';

import template from './rskVoidQuery.html!text';
import controller from './rskVoidQuery.controller';

let rskVoidQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskVoidQueryComponent;