// LINT_TAG 856A3A7BE6240FC4D30DE843C1B2755189413A6A37342291E502F77E60F60FC5
'use strict';

import template from './gtCalibrationHistory.html-modified.js';
import controller from './gtCalibrationHistory.controller';

let gtCalibrationHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gtCalibrationHistoryComponent;