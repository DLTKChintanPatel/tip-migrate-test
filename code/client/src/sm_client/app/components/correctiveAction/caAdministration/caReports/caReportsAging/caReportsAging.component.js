// LINT_TAG 30874F42E3DD5DE385ACD88867EB21FE451CECF9170FD1DC41BE04786237B74D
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
