// LINT_TAG 34E13B76491712A59E4A2839075D9E2269842B1A4E946CCE9BD464EA0C5A4DE6
'use strict';

import template from './fracasList.html!text';
import controller from './motdQuery.controller';

let fracasListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fracasListComponent;