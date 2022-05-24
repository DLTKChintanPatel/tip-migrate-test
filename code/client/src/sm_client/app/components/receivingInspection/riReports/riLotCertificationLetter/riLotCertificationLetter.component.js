// LINT_TAG 8E02C2447912B5A9559766CE455CA63214770EB6973409F71AC3851A4DEA5EC7
'use strict';

import template from './riLotCertificationLetter.html-modified.js';
import controller from './riLotCertificationLetter.controller';

let RiLotCertificationLetterComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default RiLotCertificationLetterComponent;
