// LINT_TAG 3CED3AF33E68B8100452B71A66F9D30ED558D89448E86B320E5BF0496DC157F5
'use strict';

import template from './motd.html-modified.js';
import controller from './motdState.controller';

let motdComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default motdComponent;