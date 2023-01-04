// LINT_TAG 1D4F125714823C1F274FD1952763A754D5666BAC867BDA071F09F25EF29C85F
'use strict';

import template from './cmTypeRelTaskPlanTemplate.html-modified.js';
import controller from './cmTypeRelTaskPlanTemplate.controller';

let cmTypeRelTaskPlanTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeRelTaskPlanTemplateComponent;