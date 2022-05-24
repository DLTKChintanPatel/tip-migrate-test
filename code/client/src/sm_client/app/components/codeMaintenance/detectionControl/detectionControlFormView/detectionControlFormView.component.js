// LINT_TAG 980CD39439641CD02EB83D74FC6072ED91582294A311217F8969D23D7DE8B81F
'use strict';
import template from './detectionControlFormView.html-modified.js';
import controller from './detectionControlFormView.controller';

let detectionControlFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default detectionControlFormViewComponent;
