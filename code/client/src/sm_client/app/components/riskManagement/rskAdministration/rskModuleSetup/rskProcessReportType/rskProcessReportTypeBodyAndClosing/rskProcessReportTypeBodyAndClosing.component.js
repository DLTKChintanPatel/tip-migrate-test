// LINT_TAG A87FFB24E57AABD2C5972B69990700BEBD6FD7B77CC06A90271EC69D585EB811
'use strict';
import template from './rskProcessReportTypeBodyAndClosing.html-modified.js';
import controller from './rskProcessReportTypeBodyAndClosing.controller';

let rskProcessReportTypeBodyAndClosingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskProcessReportTypeBodyAndClosingComponent;