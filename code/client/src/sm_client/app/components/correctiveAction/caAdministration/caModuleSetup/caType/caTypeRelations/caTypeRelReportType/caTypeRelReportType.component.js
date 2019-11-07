'use strict';
import template from './caTypeRelReportType.html!text';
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