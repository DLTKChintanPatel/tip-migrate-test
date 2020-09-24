// LINT_TAG 255AB44823D08885AFE696F1C792015EEC20099CAA446B6C193E97E5AD831886
'use strict';

import template from './apqVoidQuery.html!text';
import controller from './apqVoidQuery.controller';

let apqVoidQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqVoidQueryComponent;