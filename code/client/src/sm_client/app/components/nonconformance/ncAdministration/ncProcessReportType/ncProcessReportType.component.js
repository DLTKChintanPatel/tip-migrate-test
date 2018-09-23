// LINT_TAG 68F8D82FF8C3E19806DF5C6FA391BC5DC403966750FA656A8F15EA1FBA6A8936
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