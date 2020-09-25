// LINT_TAG 700CD9B725D7FA31F3126910D35059C3671819EB5450ECCAB008D3EA0DFB3EBD
'use strict';
import template from './apqTrackingReport.html!text';
import controller from './apqTrackingReport.controller';

let apqTrackingReportComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqTrackingReportComponent;