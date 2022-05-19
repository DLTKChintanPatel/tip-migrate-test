// LINT_TAG 7C83472FBE644C89470F93B058E692A90F0CBAE606DED1C096E47B69DAAB4D38
'use strict';

import template from './fmeVoidForm.html-modified.js';
import controller from './fmeVoidForm.controller';

let fmeVoidFormComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeVoidFormComponent;