// LINT_TAG 626D112F8997A8E4390969E19F28B4800BF41417E181E866F5693AD21FB99AFB
'use strict';

import template from './cmEscalationList.html-modified.js';
import controller from './cmEscalationList.controller';

let cmEscalationListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmEscalationListComponent;