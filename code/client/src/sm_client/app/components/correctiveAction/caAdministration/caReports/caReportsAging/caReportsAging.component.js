// LINT_TAG 5DA307F82BBBF8CCDCC212AB4B5086342CFF64A0254A80B41D07EDB89D61D0B7
'use strict';

import template from './caReportsAging.html!text';
import controller from './caReportsAging.controller';

let caReportsAgingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsAgingComponent;
