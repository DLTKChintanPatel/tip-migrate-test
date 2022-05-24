// LINT_TAG 765E47FA172271291C18B3BA7450CFC7C7A32CB3F8863D08FA6E2B00F88E5EFB
'use strict';

import template from './amEscalation.html-modified.js';
import controller from './amEscalationState.controller';

let amEscalationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amEscalationComponent;