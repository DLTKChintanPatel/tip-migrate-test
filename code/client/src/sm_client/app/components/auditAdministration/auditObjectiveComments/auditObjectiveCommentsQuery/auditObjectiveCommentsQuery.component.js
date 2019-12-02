'use strict';

import template from './auditObjectiveCommentsQuery.html!text';
import controller from './auditObjectiveCommentsQuery.controller';

let auditObjectiveCommentsQueryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default auditObjectiveCommentsQueryComponent;