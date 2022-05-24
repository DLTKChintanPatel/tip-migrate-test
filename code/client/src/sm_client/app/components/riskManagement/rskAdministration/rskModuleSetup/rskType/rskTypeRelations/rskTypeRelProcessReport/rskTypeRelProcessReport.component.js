// LINT_TAG 96F971F9AD30269611BDC6F40109232D9192751894233D14AE6BD81D10AC1FE9
'use strict';
import template from './rskTypeRelProcessReport.html-modified.js';
import controller from './rskTypeRelProcessReport.controller';

let rskTypeRelProcessReportComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskTypeRelProcessReportComponent;