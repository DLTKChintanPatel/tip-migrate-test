// LINT_TAG 470EF97BE87052BF2167207046DAFDF4773057A9FBAF504703E8414D7EF9A1FF
'use strict';

import template from './fmeTypeRelCaType.html-modified.js';
import controller from './fmeTypeRelCaType.controller';

let fmeTypeRelCaTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeRelCaTypeComponent;