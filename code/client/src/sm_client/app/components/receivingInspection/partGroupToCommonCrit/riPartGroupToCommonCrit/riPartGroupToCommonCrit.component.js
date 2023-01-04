// LINT_TAG 3624F95FCD6720E736E11489D48F129D2375D16EA05E05E4B67DCCC4FEEA4FB8
'use strict';
import template from './riPartGroupToCommonCrit.html-modified.js';
import controller from './riPartGroupToCommonCrit.controller';

let riPartGroupToCommonCritComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riPartGroupToCommonCritComponent;