// LINT_TAG 631A5EE7E3B6E4E2FB17C8BEB03D2DD99A63C3E2617E9849721EAEEF4CB14ED8
'use strict';
import template from './programCodeQuery.html-modified.js';
import controller from './programCodeQuery.controller';

let programCodeQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default programCodeQueryComponent;
