// LINT_TAG B8B19B0BB5803656D20C409A151B941E5C547E4E1B0E01925A9CFF93C71E5DB2
'use strict';
import template from './cmReports.html-modified.js';
import controller from './cmReportsState.controller';

let cmReportsComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmReportsComponent;