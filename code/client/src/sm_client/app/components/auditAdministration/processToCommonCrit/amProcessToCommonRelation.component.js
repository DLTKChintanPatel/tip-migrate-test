// LINT_TAG 862C372D8D0A9567F637EC137C2B6E4FB282F333713B438C4BBFE53B6E388E2C
'use strict';

import template from './amProcessToCommonRelation.html-modified.js';
import controller from './amProcessToCommonRelationState.controller';

let amProcessToCommonRelationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amProcessToCommonRelationComponent;