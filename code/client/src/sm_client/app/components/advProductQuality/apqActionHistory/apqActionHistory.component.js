// LINT_TAG ABB9BFA26601A29D8F5D5B009A99AABED7BAA8033863E3EBC3BB3C46C02CE733
'use strict';

import template from './apqActionHistory.html!text';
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