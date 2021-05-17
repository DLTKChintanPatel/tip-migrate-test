'use strict';
import template from './rskTypeRelReportType.html!text';
import controller from './rskTypeRelReportType.controller';

let rskTypeRelReportTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskTypeRelReportTypeComponent;