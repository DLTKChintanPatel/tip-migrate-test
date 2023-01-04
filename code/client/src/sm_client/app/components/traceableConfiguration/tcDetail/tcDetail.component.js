'use strict';
import template from './tcDetail.html-modified.js';
import controller from './tcDetail.controller';

let tcDetailComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcDetailComponent;