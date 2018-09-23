// LINT_TAG BF1A86F99ECD6F15B287F8AF6A87B9F1EB83344CD649B74C4A739DA958E5EFAF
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