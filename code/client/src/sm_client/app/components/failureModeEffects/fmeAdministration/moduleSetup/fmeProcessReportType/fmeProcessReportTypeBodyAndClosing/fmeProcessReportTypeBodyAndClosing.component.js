// LINT_TAG 905CCB425D5A6BC0DB5119E060AF8E7F7FF1664FD0BC1B91C12832D14E65C441
'use strict';
import template from './fmeProcessReportTypeBodyAndClosing.html-modified.js';
import controller from './fmeProcessReportTypeBodyAndClosing.controller';

let fmeProcessReportTypeBodyAndClosingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeProcessReportTypeBodyAndClosingComponent;