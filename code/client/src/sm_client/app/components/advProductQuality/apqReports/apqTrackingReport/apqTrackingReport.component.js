// LINT_TAG CF1235914F31D7B1E9476D2B383FF3EC22F708860ABDBDFDD41994B6E017D3C7
'use strict';
import template from './apqTrackingReport.html-modified.js';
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