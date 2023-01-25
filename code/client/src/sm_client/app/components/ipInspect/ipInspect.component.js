'use strict';

import template from './ipInspect.html!text';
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
