// LINT_TAG ED9FE3E6B6E3FD20BBE72F7E84B8194F564D86DE1A3989A4F8178C6199387C70
'use strict';
import template from './tcManageIndentureEventHistory.html!text';
import controller from './tcManageIndentureEventHistory.controller';

let tcManageIndentureEventHistoryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcManageIndentureEventHistoryComponent;