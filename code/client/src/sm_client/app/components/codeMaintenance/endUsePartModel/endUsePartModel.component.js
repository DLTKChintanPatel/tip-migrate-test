// LINT_TAG B58DACCB0715CD01786A9874D679BC9DFD30BDA57DEEC2676843222807218F04
'use strict';
import template from './endUsePartModel.html-modified.js';
import controller from './endUsePartModelState.controller';

let endUsePartModelComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default endUsePartModelComponent;