// LINT_TAG 34E13B76491712A59E4A2839075D9E2269842B1A4E946CCE9BD464EA0C5A4DE6
'use strict';

import template from './motdQuery.html-modified.js';
import controller from './motdQuery.controller';

let motdQueryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default motdQueryComponent;