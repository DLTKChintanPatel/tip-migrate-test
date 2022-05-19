// LINT_TAG DB3A7E13E2165105A2B495D69421A9C992BE47D33BDA919FFC2BB3419E421C7D
'use strict';

import template from './riFaiInspect.html-modified.js';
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
