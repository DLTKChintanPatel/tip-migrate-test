'use strict';
import template from './fracasQuery.html!text';
import controller from './fracasQuery.controller';

let fracasQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fracasQueryComponent;