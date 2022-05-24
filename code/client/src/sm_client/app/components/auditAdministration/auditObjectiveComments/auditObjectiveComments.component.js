// LINT_TAG 24590BBEDA90B9BC7FB679D300C801BB0A09676A509BB1680EE4D1DF8A2533B7
'use strict';

import template from './auditObjectiveComments.html-modified.js';
import controller from './auditObjectiveCommentsState.controller';

let auditObjectiveCommentsComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default auditObjectiveCommentsComponent;