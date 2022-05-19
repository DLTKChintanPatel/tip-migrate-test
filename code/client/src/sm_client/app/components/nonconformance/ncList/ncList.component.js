// LINT_TAG 26D74CED818F6645ABBE7962A5483EBEB2D26D9300F34096A3427A5E870ABAFD
'use strict';
import template from './ncList.html-modified.js';
import controller from './ncList.controller';

let ncListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncListComponent;
