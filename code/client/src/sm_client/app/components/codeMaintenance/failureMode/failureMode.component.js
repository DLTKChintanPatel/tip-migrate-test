// LINT_TAG A983D69222B517E3D6DAA7C7D879616E4266A72836F2B0E64265ED026DA1532A
'use strict';
import template from './failureMode.html-modified.js';
import controller from './failureMode.controller';

let failureModeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default failureModeComponent;