'use strict';
import template from './tcList.html-modified.js';
import controller from './tcList.controller';

let tcListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcListComponent;
