// LINT_TAG F90B9805843F1AA0D35BC9D140D2961DC7CAA0AC01F1094740ABF56D23C30247
'use strict';
import template from './riTraceableElementSelect.html-modified.js';
import controller from './riTraceableElementSelect.controller';

let RiTraceableElementSelectComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default RiTraceableElementSelectComponent;
