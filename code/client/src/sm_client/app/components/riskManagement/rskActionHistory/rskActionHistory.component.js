// LINT_TAG FF1F8FAE2AB2CBD863DF9AD7D20497508FA99BF7E8C27348C0CD632A8E5500A7
'use strict';

import template from './rskActionHistory.html!text';
import controller from './rskActionHistory.controller';

let rskActionHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskActionHistoryComponent;