// LINT_TAG E0EB8D8498751DFAC266BC17B48B9854BFE2FED0CE8F79C47EFE2541DCC704C8
'use strict';
import template from './loginIdProgramCodeAccess.html!text';
import controller from './loginIdProgramCodeAccess.controller';

let loginIdProgramCodeAccessComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default loginIdProgramCodeAccessComponent;
