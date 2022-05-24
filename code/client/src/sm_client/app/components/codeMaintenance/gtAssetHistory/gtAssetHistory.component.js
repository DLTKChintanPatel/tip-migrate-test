// LINT_TAG 34DC8C0D4E1A19ABD12E742ADB2C6F529A524AF2AC742BACAEA3D7A5121F7A4E
'use strict';

import template from './gtAssetHistory.html-modified.js';
import controller from './gtAssetHistory.controller';

let gtAssetHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gtAssetHistoryComponent;