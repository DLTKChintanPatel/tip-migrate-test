// LINT_TAG E68BF9A8676DB03FC0BD1B5077F70E4CD4BA166E2BEBF03989F6187CC3A18E14
'use strict';

import template from './cmTypeNotifications.html-modified.js';
import controller from './cmTypeNotifications.controller';

let cmTypeNotificationsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeNotificationsComponent;