// LINT_TAG 4E71E0792FF981507710E3278DB92A583AA10A79EB3A6FC8BCEF9C254B22106B
'use strict';
import template from './snReports.html-modified.js';
import controller from './snReportsState.controller';

let snReportsComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default snReportsComponent;