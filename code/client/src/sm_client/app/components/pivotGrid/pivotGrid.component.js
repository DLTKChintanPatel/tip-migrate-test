// LINT_TAG 84273ADDD140F83736B9D4120D900E9DB65D6FD2C14EE2C281A35CF4C40482BF
'use strict';

// import 'DevExpress/css/dx.common.css!';
// import '../../../styles/devExTheme.css!';

import template from './pivotGrid.html-modified.js';
import controller from './pivotGrid.controller';

let pivotGridComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "pivotgridcontainer":       '=',
            "pivotgridconfig":          '=',
            "pivotchartconfig":         '=',
            "stategenericname":         '=',
            "pivotgridfieldchooser":    '=',
            "savepivotconfig":          '=',
            "deletepivotconfig":        '=',
            "selectedgridlayoutconfig": '=',
            "results":                  '=',
            "lang":                     '=',
            "securitygroups":           '=',
            "savestate":                '=',
            "deletestate":              '=',
            "gridlayoutselect":         '=',
            "pagescope":                '='
        },
        "bindToController": true,
    };
};

export default pivotGridComponent;
