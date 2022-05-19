// LINT_TAG F4529F16EE02876561478117CEC5F79BD4471E34FED521AD8098B5F99DE242A8
'use strict';

import template from './fmeTypeRelProcessReport.html-modified.js';
import controller from './fmeTypeRelProcessReport.controller';

let fmeTypeRelProcessReportComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTypeRelProcessReportComponent;