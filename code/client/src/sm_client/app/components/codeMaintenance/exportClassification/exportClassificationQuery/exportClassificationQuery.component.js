// LINT_TAG 8C068A898B677C4573A3423D2E804BE954F46A9E949864AEBAB550240D6A5752
'use strict';
import template from './exportClassificationQuery.html!text';
import controller from './exportClassificationQuery.controller';

let exportClassificationQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default exportClassificationQueryComponent;
