'use strict';
import template from './tcDetail.html!text';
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