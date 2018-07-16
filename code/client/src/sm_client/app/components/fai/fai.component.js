'use strict';

import template from './fai.html!text';
import controller from './faiState.controller';

let FaiComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default FaiComponent;
