// LINT_TAG 3FF07298A83CAE22D51768983DD48EB0B9C93D66B6582E94B3E756A6DA007D2
'use strict';

import template from './gtAssetsCurrentlyInUse.html-modified.js';
import controller from './gtAssetsCurrentlyInUse.controller';

let gtAssetsCurrentlyInUseComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gtAssetsCurrentlyInUseComponent;