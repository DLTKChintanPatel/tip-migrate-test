// LINT_TAG BC4627BF87DA7C6E013B8546D6AED29B14E95E0A6FC3FBC25223B9EAD13107BB
'use strict';
import template from './riLabel.html-modified.js';
import controller from './riLabel.controller';

let riLabelComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "parentscope":    '=',
            "okfunction":     '@',
            "cancelfunction": '@'
        },
        "bindToController": true
    };
};

export default riLabelComponent;
