// LINT_TAG 63156FEEED9DFF54B73B15B19F1D359D204DA547F40B3C18DB9EAB84C7898825
'use strict';

import template from './apqVoidForm.html-modified.js';
import controller from './apqVoidForm.controller';

let apqVoidFormComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqVoidFormComponent;