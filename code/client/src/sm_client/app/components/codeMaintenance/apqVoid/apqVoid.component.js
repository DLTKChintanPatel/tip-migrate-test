// LINT_TAG F6E26A36677769C48E85D58793059267E02B50BD741F281EAA81043F5FDAA63D
'use strict';
import template from './apqVoid.html!text';
import controller from './apqVoidState.controller';

let APQVoidComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default APQVoidComponent;