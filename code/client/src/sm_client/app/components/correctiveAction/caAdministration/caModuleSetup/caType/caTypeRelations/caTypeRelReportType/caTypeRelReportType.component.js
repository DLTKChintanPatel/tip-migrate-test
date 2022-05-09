'use strict';
import template from './caTypeRelReportType.html';
import controller from './caTypeRelReportType.controller';

let caTypeRelReportTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caTypeRelReportTypeComponent;