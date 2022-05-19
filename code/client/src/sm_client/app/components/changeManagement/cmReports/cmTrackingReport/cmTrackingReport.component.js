// LINT_TAG E52D2022BB49305154A626A473AA9D2BF7706C0FFECA8E828BC61E132B8CFB09
'use strict';
import template from './cmTrackingReport.html-modified.js';
import controller from './cmTrackingReport.controller';

let cmTrackingReportComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTrackingReportComponent;