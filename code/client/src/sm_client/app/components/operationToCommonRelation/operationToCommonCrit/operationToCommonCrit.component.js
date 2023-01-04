// LINT_TAG 7E6EF197212D75404C556B026649A08EC5EACF7D698A4B0929493BEC50D318DF
'use strict';
import template from './operationToCommonCrit.html-modified.js';
import controller from './operationToCommonCrit.controller';

let operationToCommonCritComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default operationToCommonCritComponent;