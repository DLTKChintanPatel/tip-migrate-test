// LINT_TAG AAA6EFDFA2C452BC5915D4197B08C51DE78703C28B379193A16DA973FD8CE920
'use strict';

import template from './amPassFailCodeForm.html!text';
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