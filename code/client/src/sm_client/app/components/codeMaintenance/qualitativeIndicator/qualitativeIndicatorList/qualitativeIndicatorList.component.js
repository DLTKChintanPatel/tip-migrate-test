'use strict';
import template from './qualitativeIndicatorList.html-modified.js';
import controller from './qualitativeIndicatorList.controller';

let qualitativeIndicatorListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default qualitativeIndicatorListComponent;
