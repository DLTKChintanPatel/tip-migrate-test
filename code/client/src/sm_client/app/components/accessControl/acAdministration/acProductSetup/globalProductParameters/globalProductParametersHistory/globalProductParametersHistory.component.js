// LINT_TAG 63759CBDEC5DA04368DF905ADBDD5A4CC8F44FF4DC74D383D93240AD3DAB17A5
'use strict';

import template from './globalProductParametersHistory.html!text';
import controller from './globalProductParametersHistory.controller';

let globalProductParametersHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default globalProductParametersHistoryComponent;