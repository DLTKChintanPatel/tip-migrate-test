// LINT_TAG B5792945D17C04632C36A8BE69D645E4ED4EA753DDFDB588C92C9A1C1BC41910
'use strict';

// import 'DevExpress/css/dx.common.css!';
// import '../../../styles/devExTheme.css!';

import template from './treeList.html!text';
import controller from './treeList.controller';

let treeListComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "treelistcontainer": '=',
            "treelistconfig":    '=',
            "results":           '=',
            "treelistcolumns":   '=',
            "treelistcanedit":   '=',
            "lang":              '=',
            "pagescope":         '='
        },
        "bindToController": true
    };
};

export default treeListComponent;
