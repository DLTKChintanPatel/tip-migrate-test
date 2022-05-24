// LINT_TAG FF1F8FAE2AB2CBD863DF9AD7D20497508FA99BF7E8C27348C0CD632A8E5500A7
'use strict';

import template from './apqActionHistory.html-modified.js';
import controller from './apqActionHistory.controller';

let apqActionHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqActionHistoryComponent;