// LINT_TAG F6486B63EDCAFCE8C232D602F6A87B061E1E57B7E6B868B26CC357C01FB24C7
'use strict';

import template from './riFaiReport.html-modified.js';
import controller from './riFaiReport.controller';

let RiFaiReportComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default RiFaiReportComponent;
