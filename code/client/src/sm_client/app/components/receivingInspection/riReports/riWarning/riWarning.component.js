// LINT_TAG CA56412392F9017A67ED31301969682E17ECFFE05DA5F2B86D8BC012C45B02AA
'use strict';

import template from './riWarning.html!text';
import controller from './riWarningState.controller';

let riWarningComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riWarningComponent;