// LINT_TAG D563BC6B66C0C800C9E6343F80F2C4C02905975600F32712983A306189FF9970
'use strict';
import template from './fmeProcessReportType.html-modified.js';
import controller from './fmeProcessReportTypeState.controller';

let fmeProcessReportTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeProcessReportTypeComponent;