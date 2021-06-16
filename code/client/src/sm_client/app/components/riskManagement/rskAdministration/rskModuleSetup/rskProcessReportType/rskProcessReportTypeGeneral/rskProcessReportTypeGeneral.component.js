// LINT_TAG 7FE63D6284C6D0282F6EB8959A777A2A07574B7525B2F2C3384CFFE8EA436D58
'use strict';
import template from './rskProcessReportTypeGeneral.html!text';
// import controller from './rskProcessReportTypeGeneral.controller';

let rskProcessReportTypeGeneralComponent = function() {
    return {
        template,
        // controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskProcessReportTypeGeneralComponent;