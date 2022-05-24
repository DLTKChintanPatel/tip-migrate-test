'use strict';

import template from './ipInspect.html-modified.js';
import controller from './ipInspectState.controller';

let IpInspectComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default IpInspectComponent;
