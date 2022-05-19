// LINT_TAG ECD6C9BD52699A477E65139E7CF8474A382AAC348D69D89A8F3D6811B3B595B2
'use strict';
import template from './SnProcReportType.html-modified.js';
import controller from './SnProcReportTypeState.controller';

let SnProcReportTypeComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default SnProcReportTypeComponent;
