// LINT_TAG 7830B496CA6F67316E9AE770A4509569C64C11A39C607AEDC02D1FA49648FBCE
'use strict';
import template from './exportClassification.html!text';
import controller from './exportClassificationState.controller';

let exportClassificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default exportClassificationComponent;