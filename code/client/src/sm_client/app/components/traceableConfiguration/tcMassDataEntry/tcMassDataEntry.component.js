'use strict';
import template from './tcMassDataEntry.html-modified.js';
import controller from './tcMassDataEntry.controller';

let tcMassDataEntryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcMassDataEntryComponent;