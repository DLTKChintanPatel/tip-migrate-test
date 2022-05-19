// LINT_TAG 2C8B594952D3F0BB75E44BD50339601CE0FCB4AF7B0B0E2C4E10CC34DEC3DEB5
'use strict';

import template from './assetFamilyQuery.html-modified.js';
import controller from './assetFamilyQuery.controller';

let assetFamilyQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetFamilyQueryComponent;
