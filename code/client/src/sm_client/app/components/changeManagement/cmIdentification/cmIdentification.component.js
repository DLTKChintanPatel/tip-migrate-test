// LINT_TAG 269B914DA91A8D9827B60BA71793A7E705EC918B0276335B262439201768913E
'use strict';
import template from './cmIdentification.html-modified.js';
import controller from './cmIdentification.controller';

let cmIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmIdentificationComponent;
