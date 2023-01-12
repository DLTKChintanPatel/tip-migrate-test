// LINT_TAG C8D05159D64215E41D6D9B92750E84791B66A6552BF4574AA166D6FA13F7FBED
'use strict';

import template from './serverLogMaintenance.html-modified.js';
import controller from './serverLogStateMaintenace.controller';

let serverLogMaintenanceComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default serverLogMaintenanceComponent;
