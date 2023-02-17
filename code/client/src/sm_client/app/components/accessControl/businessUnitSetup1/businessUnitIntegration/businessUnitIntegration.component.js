// LINT_TAG E66AAFDE62A565301F47CCE7EDBA5251F3DABABF1F1CEB2D08CA52272A32C883
'use strict';
import template from './businessUnitIntegration.html-modified.js';
import controller from './businessUnitIntegration.controller';

let businessUnitIntegrationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitIntegrationComponent;