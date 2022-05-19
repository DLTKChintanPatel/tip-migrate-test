// LINT_TAG C32955B9FC73F3B6E776E1B42DF3AAC728CDFAB6ABB6D116107AE33296089F31
'use strict';
import template from './chReports.html-modified.js';
import controller from './chReportsState.controller';

let chReportsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chReportsComponent;
