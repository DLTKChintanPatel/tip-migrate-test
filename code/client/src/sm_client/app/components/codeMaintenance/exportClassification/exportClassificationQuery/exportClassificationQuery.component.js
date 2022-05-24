// LINT_TAG AEECA9B1EE7165D3430318A760235A1525E143F4D05C89C94B77E585DB3E31E4
'use strict';
import template from './exportClassificationQuery.html-modified.js';
import controller from './exportClassificationQuery.controller';

let exportClassificationQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default exportClassificationQueryComponent;
