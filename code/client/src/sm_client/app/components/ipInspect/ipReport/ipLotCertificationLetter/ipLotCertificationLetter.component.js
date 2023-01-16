// LINT_TAG 4862C0A34119A0343476E8828A97E6FEAA9C338DA5D9AC1B3637076EA016600A
'use strict';
import template from './ipLotCertificationLetter.html-modified.js';
import controller from './ipLotCertificationLetter.controller';

let IpLotCertificationLetterComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default IpLotCertificationLetterComponent;
