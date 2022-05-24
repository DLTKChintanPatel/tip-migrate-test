// LINT_TAG AC4F47E98DEA41A80EDD93522B74154C3DE623C2FF9938C4BBBC1D67942A8EED
'use strict';

import template from './fmeActionHistory.html-modified.js';
import controller from './fmeActionHistory.controller';

let fmeActionHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeActionHistoryComponent;