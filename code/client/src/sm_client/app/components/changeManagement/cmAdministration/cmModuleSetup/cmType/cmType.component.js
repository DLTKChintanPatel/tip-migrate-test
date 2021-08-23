// LINT_TAG 4FB464E7713F14E0D7D6487ACEF746BE119B822370418E30CCA9153522A8CC5A
'use strict';

import template from './cmType.html!text';
import controller from './cmTypeState.controller';

let cmTypeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeComponent;