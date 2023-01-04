'use strict';

import template from './fai.html-modified.js';
import controller from './faiState.controller';

let FaiComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default FaiComponent;
