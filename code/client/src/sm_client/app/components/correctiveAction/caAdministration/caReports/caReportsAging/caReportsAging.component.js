// LINT_TAG 15BF14747CC4FDFA0E9400F1F017BCB51D02DC5B60050BB47BAAF789814CFF44
'use strict';

import template from './caReportsAging.html-modified.js';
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
