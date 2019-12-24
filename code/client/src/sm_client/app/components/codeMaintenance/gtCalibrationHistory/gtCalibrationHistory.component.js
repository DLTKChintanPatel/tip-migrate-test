// LINT_TAG C78EDDBD446E1AF657099EA6C2B7D8D1500E64B3398B1501F3BD366B2BB9F72A
'use strict';

import template from './gtCalibrationHistory.html!text';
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