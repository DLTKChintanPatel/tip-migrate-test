// LINT_TAG 3764FDCDE1E9C3A3C00D20E0A907728B3F5C04B97F2C1F58E101BF8D90185B86
'use strict';

// import 'DevExpress/css/dx.common.css!';
// import '../../../styles/devExTheme.css!';

import template from './treeList.html-modified.js';
import controller from './treeList.controller';

let treeListComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "treelistcontainer":            '=',
            "treelistconfig":               '=',
            "results":                      '=',
            "treelistcolumns":              '=',
            "treelistcanedit":              '=',
            "lang":                         '=',
            "pagescope":                    '=',
            "stategenericname":             '=',
            "selectedtreelistlayoutconfig": '=',
            "securitygroups":               '=',
            "savestate":                    '=',
            "deletestate":                  '='
        },
        "bindToController": true
    };
};

export default treeListComponent;
