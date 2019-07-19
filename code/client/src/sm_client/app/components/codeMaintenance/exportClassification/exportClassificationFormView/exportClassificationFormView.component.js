// LINT_TAG 87DE36B401CE343AF238671414A0621DDD392B6CAA30A1428EC072B755F6915F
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
