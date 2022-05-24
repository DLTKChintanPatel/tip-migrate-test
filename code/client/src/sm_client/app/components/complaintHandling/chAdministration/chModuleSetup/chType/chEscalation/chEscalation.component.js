// LINT_TAG 66D7016AB8CBE1F319035949DB9A63F9DBD2863D6ACDC3B95A8B2CF36A01C856
'use strict';
import template from './chEscalation.html-modified.js';
import controller from './chEscalation.controller';

let chEscalationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chEscalationComponent;