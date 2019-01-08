// LINT_TAG 1F094430EDDEF949429E26FC96A5AC924E185545B78E64A7E9524F35F572095A
'use strict';

import template from './riFaiInspect.html!text';
import controller from './riFaiInspect.controller';

let riFaiInspectComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riFaiInspectComponent;
