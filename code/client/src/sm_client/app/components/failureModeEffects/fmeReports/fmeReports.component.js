// LINT_TAG 2276B8CE1577900490D3885E0CE18BC5AFF8C8ED181B27D17C985D1D1BE98688
'use strict';
import template from './fmeReports.html-modified.js';
import controller from './fmeReportsState.controller';

let fmeReportsComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeReportsComponent;