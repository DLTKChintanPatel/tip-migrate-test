'use strict';
import template from './tcMassDataEntry.html!text';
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