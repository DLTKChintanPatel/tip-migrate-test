// LINT_TAG B9A1184DD95257FC4017F2FDAC2DAD02FACC1A413AF931FC3AFB63F80D6EB5BF
'use strict';

import template from './genericNotificationTemplate.html-modified.js';
import controller from './genericNotificationTemplate.controller';

let genericNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            'readOnly':   '<',
            'moduleType': '<'
        },
        "bindToController": true
    };
};

export default genericNotificationTemplateComponent;