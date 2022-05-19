// LINT_TAG 56C85653BA669B881F1A40BC0C270D7CCA9164C1881DBA373E7D59A1AFD2C57C
'use strict';

import template from '../../../shopFloorExecution/sfeTestInspect/sfeTestInspectNcCreate/sfeTestInspectNcCreate.html-modified.js';
import controller from '../../../shopFloorExecution/sfeTestInspect/sfeTestInspectNcCreate/sfeTestInspectNcCreate.controller';

let testInspectNcCreateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default testInspectNcCreateComponent;
