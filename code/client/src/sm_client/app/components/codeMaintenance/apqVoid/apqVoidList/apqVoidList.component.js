// LINT_TAG 4A40360F50FAC058BFB5B73BF5EBE35BF104DF377F00E1DDC0BABC4B1FD32256
'use strict';

import template from './apqVoidList.html!text';
import controller from './apqVoidList.controller';

let apqVoidListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqVoidListComponent;