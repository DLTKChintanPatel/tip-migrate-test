// LINT_TAG 35CF94099460E373CD658BEAD3EECF06F36DF2970DEF51DB8BB359E183E5093D
'use strict';

import template from './cmTypeActivation.html-modified.js';
import controller from './cmTypeActivation.controller';

let cmTypeActivationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeActivationComponent;