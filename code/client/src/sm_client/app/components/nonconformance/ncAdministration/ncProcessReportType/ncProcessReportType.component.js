// LINT_TAG B2301D8FC6199DF5081450849E69A026CC4F4FD4D235027BC57E65FF78AE3E74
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