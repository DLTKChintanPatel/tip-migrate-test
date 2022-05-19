// LINT_TAG 14BD58AADF35F15DE333C240D0687C08FAF5B6BCCA3BB40013B85A55BAD70A23
'use strict';

import template from './rskVoidForm.html-modified.js';
import controller from './rskVoidForm.controller';

let rskVoidFormComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskVoidFormComponent;