// LINT_TAG B819C2A3D0DF0C74B025962559784E9236952549F7DC4F9F183CD21D6C354BF9
'use strict';

import template from './options.html!text';
import controller from './options.controller';

let optionsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default optionsComponent;