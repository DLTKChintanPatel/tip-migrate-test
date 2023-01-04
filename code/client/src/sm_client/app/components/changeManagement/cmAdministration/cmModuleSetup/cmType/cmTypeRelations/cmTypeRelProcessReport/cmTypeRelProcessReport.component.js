// LINT_TAG 8E12DC25D3D2A901B83F3C6E0640CDE22303DA294D333F293FA1ADAB7E253E3C
'use strict';

import template from './cmTypeRelProcessReport.html-modified.js';
import controller from './cmTypeRelProcessReport.controller';

let cmTypeRelProcessReportComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeRelProcessReportComponent;