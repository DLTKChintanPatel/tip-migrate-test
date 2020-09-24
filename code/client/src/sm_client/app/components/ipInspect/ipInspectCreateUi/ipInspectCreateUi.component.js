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
