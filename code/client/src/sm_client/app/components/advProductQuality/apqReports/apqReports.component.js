// LINT_TAG 7A8A01D881DEBBDACCC5B3FFA3D85DF10A9B0E99774B64272F58606F373F48B5
'use strict';
import template from './apqReports.html-modified.js';
import controller from './apqReportsState.controller';

let apqReportsComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqReportsComponent;