// LINT_TAG B57E3382D7708D5EDC2E080569ABFF20DBD178173420B5929C41CF6F4E3EDC43
'use strict';
import template from './exportClassification.html-modified.js';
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