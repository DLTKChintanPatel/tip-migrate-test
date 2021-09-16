// LINT_TAG 78042D1B56874F464998A7C39576BDCEDEBC940E0F480A3099971CB163FF6934
'use strict';

import template from './cmTypeRelations.html!text';
import controller from './cmTypeRelations.controller';

let cmTypeRelationsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeRelationsComponent;