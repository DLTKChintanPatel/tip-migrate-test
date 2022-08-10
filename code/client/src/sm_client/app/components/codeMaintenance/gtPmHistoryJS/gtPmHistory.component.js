// LINT_TAG 2A188F9F3EA876C3C3017A807941103A39B76D6B8018BA9A917DED6EFCB3E085
'use strict';

import template from './gtPmHistory.html-modified.js';
import controller from './gtPmHistory.controller';

let gtPmHistoryComponent = function () {
    return {
        template,
        controller,
        "restrict": 'E',
        "controllerAs": 'vm',
        "scope": {},
        "bindToController": true
    };
};

export default gtPmHistoryComponent;