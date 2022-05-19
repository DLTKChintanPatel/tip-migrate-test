// LINT_TAG 4D325F86733FA9A0FA6CAC9E9FE402D197E7425618DD46CFB2100A6ABFA2FAE3
'use strict';

import template from './fmeTypeActivation.html-modified.js';
import controller from './fmeTypeActivation.controller';

let fmeTypeActivationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeActivationComponent;