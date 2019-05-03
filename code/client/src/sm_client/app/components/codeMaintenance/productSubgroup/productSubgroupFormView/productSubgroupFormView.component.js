// LINT_TAG E7F62445A85A4FE0DB37E66C58F2FBEFD20982A15B48545AACAD939A0CE1E2CF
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
