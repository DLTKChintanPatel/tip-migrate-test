// LINT_TAG FB87A051F138ECC34DF4E58455F59DCBBF39941656F39D9A713388C80766950
'use strict';
import template from './detectionControlList.html-modified.js';
import controller from './detectionControlList.controller';

let detectionControlListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default detectionControlListComponent;
