// LINT_TAG 6DDBBD4BDEA65AFAF76373B38E64720B2AB951018968EED175D5DE0261E92FE3
'use strict';
import template from './exportClassificationFormView.html!text';
import controller from './exportClassificationFormView.controller';

let exportClassificationFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default exportClassificationFormViewComponent;
