// LINT_TAG F4B5F76D7E0D4F0AA8CEDEAEFFD567AB861EA81914B19FB0B60B9B0DB1C2D910
'use strict';

import template from './caReportsActionPending.html!text';
import controller from './caReportsActionPending.controller';

let caReportsActionPendingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsActionPendingComponent;
