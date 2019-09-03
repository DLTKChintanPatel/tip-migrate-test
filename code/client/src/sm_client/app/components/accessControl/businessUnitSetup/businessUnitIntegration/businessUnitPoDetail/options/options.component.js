// LINT_TAG D6BDFEA53A1FD438A1103EC7B5E6C2417CC93BB4524F881A22675D6B3D45A454
'use strict';

import template from './options.html!text';
import controller from './options.controller';

let optionsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default optionsComponent;