// LINT_TAG C9F505FE4D0C203EE7920C81D962AD2224D564F00AB7E8424FF6C5CD3F700FDC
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