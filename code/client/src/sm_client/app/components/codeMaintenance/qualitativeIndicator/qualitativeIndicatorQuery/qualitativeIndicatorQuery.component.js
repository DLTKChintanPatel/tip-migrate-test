'use strict';
import template from './qualitativeIndicatorQuery.html';
import controller from './qualitativeIndicatorQuery.controller';

let qualitativeIndicatorQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default qualitativeIndicatorQueryComponent;
