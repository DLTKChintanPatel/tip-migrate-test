// LINT_TAG AB01815A740C01A4A1C1C1EDB5440849C999BA82E4B96D8B2B44C97424B7B994
'use strict';

import template from './apqVoidList.html-modified.js';
import controller from './apqVoidList.controller';

let apqVoidListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqVoidListComponent;