// LINT_TAG D8C4F995EF1D503A0CC47411FCD826ECF77A61728FDC4C46CF76F7872540F28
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