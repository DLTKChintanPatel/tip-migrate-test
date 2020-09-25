// LINT_TAG 29F719D896D4136480A2305F0C369A34BDE1ACF429AB8299043D7DF5F5D8E7A9
'use strict';
import template from './ipInspectCreateUi.html!text';
import controller from './ipInspectCreateUi.controller';

let ipInspectCreateUiComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ipInspectCreateUiComponent;
