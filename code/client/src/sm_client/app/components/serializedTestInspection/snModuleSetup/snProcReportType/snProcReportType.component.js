// LINT_TAG 777F481BA1C1604FEF5B721C5782B06D00F204F33E69CD4A9A42F8330EEF195E
'use strict';
import template from './SnProcReportType.html!text';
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
