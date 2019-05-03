// LINT_TAG 8B243CD56E43C03A01FE99A81DD8C21DA28CE43F6E32F88C8D9C975E39D5699D
'use strict';
import template from './productSubgroupFormView.html!text';
import controller from './productSubgroupFormView.controller';

let productSubgroupFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productSubgroupFormViewComponent;
