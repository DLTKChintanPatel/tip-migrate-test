// LINT_TAG BAA87FAE957EA9E913B0EC6F8DD21C07BA242DB039E46C569E53E41CB1F2ACA3
'use strict';
import template from './fmeTrackingReport.html-modified.js';
import controller from './fmeTrackingReport.controller';

let fmeTrackingReportComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTrackingReportComponent;