// LINT_TAG 4776B9F48A2251CDBC3C9AE723510CF725D0B87AC6A40DE13238EF4F8E3664A4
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