// LINT_TAG 57452891E2B4E39E23344E9912521A131A6F3974C25A3200AE81B5AB640CD467
'use strict';

import template from './amPassFailCodeList.html!text';
import controller from './amPassFailCodeList.controller';

let amPassFailCodeListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amPassFailCodeListComponent;