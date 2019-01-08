// LINT_TAG 38B24AF8BE9AE05399F9EA6919A221297D410E3A8F7B346E99CA4C66F8BD8B0D
'use strict';

import template from './riFai.html!text';
import controller from './riFaiState.controller';

let RiFaiComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default RiFaiComponent;
