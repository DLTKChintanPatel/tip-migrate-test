// LINT_TAG 6DF86C9753FB9707B2969D9660B34FC47BDA9C25B8F1A2C7CA4F531AD8CC0DA8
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