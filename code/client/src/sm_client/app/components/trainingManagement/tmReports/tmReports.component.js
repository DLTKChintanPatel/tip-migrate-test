// LINT_TAG DA3B7EF5AD1634B3D7EC93CC3A261A68B9C12F4D7E1BB50DA0E41734E9E9FFA4
'use strict';
import controller from './tmReportsState.controller';
import template from './tmReports.html-modified.js';

let tmReportsComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tmReportsComponent;
