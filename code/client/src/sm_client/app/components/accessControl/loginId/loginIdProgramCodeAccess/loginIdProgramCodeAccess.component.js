// LINT_TAG EB1B670AEE84C698562FCFFA0E754D28637AA5573F300B65309F1D53F7C68A0
'use strict';
import template from './loginIdProgramCodeAccess.html-modified.js';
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
