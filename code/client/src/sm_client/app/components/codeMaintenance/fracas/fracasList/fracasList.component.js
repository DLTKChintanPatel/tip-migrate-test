'use strict';
import template from './fracasList.html';
import controller from './fracasList.controller';

let fracasListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fracasListComponent;
