// LINT_TAG 45F60B090FA47CE7A5EA40FDD860755E71C36EEE85BFA27CAE00446C9C03CBD5
'use strict';
import template from './fmeVoid.html-modified.js';
import controller from './fmeVoidState.controller';

let FMEVoidComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default FMEVoidComponent;