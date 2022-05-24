// LINT_TAG 82CA291ACB264E6B84DA1EF0DA15DA42EB9B70D3C69C70F2B901990DC5E8A534
'use strict';
import template from './personnelClassFindForm.html-modified.js';
import controller from './personnelClassFindForm.controller';

let personnelClassFindFormComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default personnelClassFindFormComponent;