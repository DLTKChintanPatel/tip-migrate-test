// LINT_TAG 2AEC95B98F37AB29EFD728427E6C814DEF1434EAE76328FA8B8F0E1E56EE2425
'use strict';
import template from './uiConfiguration.html-modified.js';
import controller from '../riParametersState.controller';

let uiConfigurationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default uiConfigurationComponent;
