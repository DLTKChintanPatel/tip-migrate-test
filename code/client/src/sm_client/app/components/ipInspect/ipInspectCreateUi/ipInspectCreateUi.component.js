// LINT_TAG 15CFBF900BB59BBA8FFAFB290C080E59B167EA9CC06CCDC69E3A7F9BC29F75D8
'use strict';
import template from './ipInspectCreateUi.html-modified.js';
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
