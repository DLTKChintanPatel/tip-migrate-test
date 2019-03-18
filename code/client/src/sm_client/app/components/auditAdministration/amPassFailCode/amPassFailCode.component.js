// LINT_TAG 52C4439E54CD0904AFF7C0A30DB834E7B075CF85E2C6F7D1EC383280DE8ED061
'use strict';

import template from './amPassFailCode.html!text';
import controller from './amPassFailCodeState.controller';

let amPassFailCodeComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amPassFailCodeComponent;