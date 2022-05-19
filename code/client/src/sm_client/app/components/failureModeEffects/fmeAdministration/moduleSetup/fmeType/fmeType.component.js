// LINT_TAG 2A2A8A139A023C5E3CDD4C2DEEAD400D787C66D766F5135BE99C74E2BF93E1D
'use strict';

import template from './fmeType.html-modified.js';
import controller from './fmeTypeState.controller';

let fmeTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeComponent;