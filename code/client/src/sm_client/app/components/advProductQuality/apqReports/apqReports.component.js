// LINT_TAG B1ECC0631636703798A997FC1E924E84D610E0B179584948C352D7DFD7A17A53
'use strict';
import template from './apqReports.html!text';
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