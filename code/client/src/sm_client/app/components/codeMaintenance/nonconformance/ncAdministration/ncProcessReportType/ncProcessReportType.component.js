// LINT_TAG 799EA060EFB37091B8C44108D5EBED29AAE70096EED2C65BA3BCF090F474C937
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