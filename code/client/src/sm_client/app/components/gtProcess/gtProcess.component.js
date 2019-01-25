// LINT_TAG C3E9B435E2DAC5B1D5AF5D9B909B42B9BC505370C16BA64F39A9A6E1D0D3001B
'use strict';

import template from './gtProcess.html!text';
import controller from './gtProcessState.controller';

let GtProcessComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default GtProcessComponent;
