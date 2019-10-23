// LINT_TAG 38656ED24FB7EE1C2B092F4027C161AFCAC104AC5F8A7F8EDC9AB1D84CE3B1A4

'use strict';

import template from './ncReportsAging.html!text';
import controller from './ncReportsAging.controller';

let ncReportsAgingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncReportsAgingComponent;