// LINT_TAG EB1FF5638C86E9A85EBEC3C26017F4DECBE952D84FC0B27978742F81881FCC2F
'use strict';
import template from './tcmHostInventoryList.html-modified.js';
import controller from './tcmHostInventoryList.controller';

let tcmHostInventoryListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcmHostInventoryListComponent;
