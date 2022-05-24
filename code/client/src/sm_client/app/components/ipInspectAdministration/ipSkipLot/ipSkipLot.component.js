// LINT_TAG 8A74C561E3D2D0AAA66B2698E3A347E6A8CAC8A1F3985FD70A7BA2A2B66C671C
'use strict';
import template from './ipSkipLot.html-modified.js';
import controller from './ipSkipLotState.controller';

let ipSkipLotComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ipSkipLotComponent;
