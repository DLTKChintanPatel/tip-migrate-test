// LINT_TAG AE8C916E8F35A90CE211712932DC955A5571A26B0DF6B90D1853EF00A2CD5385
'use strict';

import template from './amPassFailCodeForm.html-modified.js';
import controller from './amPassFailCodeForm.controller';

let amPassFailCodeFormComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amPassFailCodeFormComponent;