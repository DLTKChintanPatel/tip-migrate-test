// LINT_TAG 3DD4AEE9B6B1087E5F8CB259682AA16E1F684EDAA0F45D195298E754AD8D82CD
'use strict';

import template from './fmeVoidList.html-modified.js';
import controller from './fmeVoidList.controller';

let fmeVoidListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeVoidListComponent;