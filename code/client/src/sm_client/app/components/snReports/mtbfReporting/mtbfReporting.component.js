// LINT_TAG F0C181B95AE4106B95917030C0303498016A708BAF7A3F8F19D3866D0E181858
'use strict';
import template from './mtbfReporting.html-modified.js';
import controller from './mtbfReporting.controller';

let mtbfReportingComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default mtbfReportingComponent;