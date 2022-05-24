// LINT_TAG CA8E8DCAF1E9F2559FE63A1BA86BB8ABC2F5B226C53B50FBCF845DC4B2EF22BA
'use strict';

import template from './assetFamily.html-modified.js';
import controller from './assetFamilyState.controller';

let assetFamilyComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetFamilyComponent;