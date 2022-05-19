'use strict';
import template from './qualitativeIndicatorFormView.html-modified.js';
import controller from './qualitativeIndicatorFormView.controller';

let qualitativeIndicatorFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default qualitativeIndicatorFormViewComponent;