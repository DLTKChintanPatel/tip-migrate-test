// LINT_TAG 9156731C09AD0F38274622CF0FB797AF99BF3EC45624CFA8478D7E20C32FB449
'use strict';

import template from './apqApprovals.html!text';
import controller from './apqApprovals.controller';

let apqApprovalsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqApprovalsComponent;