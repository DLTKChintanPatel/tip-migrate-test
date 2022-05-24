// LINT_TAG B68BB480F9C0008D42294AE8AD74EDAD745F1E9F55A05867EBE1D3020878C89E
'use strict';

import template from './fracas.html-modified.js';
import controller from './fracasState.controller';

let fracasComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fracasComponent;