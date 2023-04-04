// LINT_TAG 83694309D26BA0ED273BE6457E68561386AAFEEF58821BA667AD171019BCBAFC
'use strict';
import template from './tcManageIndentureEventHistory.html-modified.js';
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
