// LINT_TAG E7DCB9D038EC8042F299A26FA8DE007995DAD82912F3F56F4F10C51CEBA65A19
'use strict';

import template from './options.html-modified.js';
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