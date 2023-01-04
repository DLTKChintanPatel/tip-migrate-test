// LINT_TAG 6923ADE4EBB98F2CF3891B6DEC655DE015B0DDFC7FC1B239F8A82561EC8CB437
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