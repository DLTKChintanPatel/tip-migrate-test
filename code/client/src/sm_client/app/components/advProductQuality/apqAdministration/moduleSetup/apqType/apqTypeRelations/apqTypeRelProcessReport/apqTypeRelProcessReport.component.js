// LINT_TAG A8F2EF1B22D9A5EAEB03B0B31B9619FC30B0D00F3A89CE0FD60EBDAE08E7BDA4
'use strict';

import template from './apqTypeRelProcessReport.html-modified.js';
import controller from './apqTypeRelProcessReport.controller';

let apqTypeRelProcessReportComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqTypeRelProcessReportComponent;