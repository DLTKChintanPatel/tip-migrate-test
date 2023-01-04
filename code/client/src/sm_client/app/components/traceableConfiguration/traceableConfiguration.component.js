'use strict';
import template from './traceableConfiguration.html-modified.js';
import controller from './traceableConfigurationState.controller';

let traceableConfigurationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default traceableConfigurationComponent;