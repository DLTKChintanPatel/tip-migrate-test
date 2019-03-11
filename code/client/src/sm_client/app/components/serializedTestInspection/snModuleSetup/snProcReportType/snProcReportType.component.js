// LINT_TAG 423E8828EBBFCDC8C9BBA41085D0D8B6F79A562E627CF9E118FCBB702C2A6F3A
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
