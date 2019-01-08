// LINT_TAG 4AFD078F634F2C5873537BE4C44CCDE97705EA6AA98DAC401D12C8416DAD464F
'use strict';

import template from './riFaiList.html!text';
import controller from './riFaiList.controller';

let riFaiListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riFaiListComponent;