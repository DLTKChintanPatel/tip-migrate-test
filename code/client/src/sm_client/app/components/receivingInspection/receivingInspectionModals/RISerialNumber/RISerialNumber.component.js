// LINT_TAG C864B4BD327ACD3C650EB22CD91B933202CC1067B880A0B2F3F2C34458069816
'use strict';
import template from './RISerialNumber.html-modified.js';
import controller from './RISerialNumber.controller';

let RISerialNumberComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default RISerialNumberComponent;
