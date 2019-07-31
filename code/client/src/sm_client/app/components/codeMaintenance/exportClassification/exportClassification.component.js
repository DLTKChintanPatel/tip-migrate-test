// LINT_TAG 40CCD77578168564E51654C0F7B7F30E9918C187AD7E9C034454A544B412528D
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