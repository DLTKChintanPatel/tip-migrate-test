// LINT_TAG 33AA5E602B07A807AE8AFABA7E230E331D6A253C8D24524FBE38639A121AE8B0
'use strict';
import template from './rskProcessReportType.html-modified.js';
import controller from './rskProcessReportTypeState.controller';

let rskProcessReportTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskProcessReportTypeComponent;