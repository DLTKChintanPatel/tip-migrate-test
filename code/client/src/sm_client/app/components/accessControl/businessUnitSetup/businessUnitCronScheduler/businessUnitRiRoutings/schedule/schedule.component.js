// LINT_TAG 6F0E61567A5AFA39A095DAB808F989A0EFB43457440D6662D96BAE8ADD727D86
'use strict';

import template from './schedule.html-modified.js';
import controller from './schedule.controller';

let scheduleComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default scheduleComponent;