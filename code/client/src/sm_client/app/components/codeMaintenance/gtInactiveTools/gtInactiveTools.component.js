// LINT_TAG DBAADEADE7C307814206566D664D7D03863333C5454039D38C677C8FF4CA1C9A
'use strict';

import template from './gtInactiveTools.html-modified.js';
import controller from './gtInactiveTools.controller';

let gtInactiveToolsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gtInactiveToolsComponent;