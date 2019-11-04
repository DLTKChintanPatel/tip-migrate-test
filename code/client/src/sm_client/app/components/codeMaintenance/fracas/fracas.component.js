'use strict';
import template from './fracas.html!text';
import controller from './fracas.controller';

let fracasComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fracasComponent;