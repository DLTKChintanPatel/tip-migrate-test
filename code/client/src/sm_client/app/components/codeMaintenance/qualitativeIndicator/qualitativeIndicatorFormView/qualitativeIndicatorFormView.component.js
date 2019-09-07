'use strict';
import template from './qualitativeIndicatorFormView.html!text';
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