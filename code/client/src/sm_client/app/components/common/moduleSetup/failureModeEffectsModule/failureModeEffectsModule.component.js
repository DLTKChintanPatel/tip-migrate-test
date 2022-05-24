// LINT_TAG 959BBAE16389C483BAC1717D01DA5696AA7F756815E020631572BA64FD60C6FC
'use strict';

import template from './failureModeEffectsModule.html-modified.js';
import controller from './failureModeEffectsModule.controller';

let failureModeEffectsModuleComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default failureModeEffectsModuleComponent;
