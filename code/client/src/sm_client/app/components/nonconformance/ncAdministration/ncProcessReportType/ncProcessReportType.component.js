// LINT_TAG 68F1FC2F8200BBF8E04CCE2CC6295FC00C30CB27B2E0662AF05D3A33DEC3F9F1
'use strict';
import template from './ncProcessReportType.html!text';
import controller from './ncProcessReportTypeState.controller';

let ncProcessReportTypeComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncProcessReportTypeComponent;