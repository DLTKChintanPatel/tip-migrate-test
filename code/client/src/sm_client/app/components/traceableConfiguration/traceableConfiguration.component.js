'use strict';
import template from './traceableConfiguration.html!text';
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