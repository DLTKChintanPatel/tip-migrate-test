// LINT_TAG D2AA955F98C02C03A914E814E4DF2DABAD4BFD865FAA0DFD7A204BA104A1E805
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