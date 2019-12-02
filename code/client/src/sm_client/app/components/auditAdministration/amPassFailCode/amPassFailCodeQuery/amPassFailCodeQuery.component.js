'use strict';

import template from './amPassFailCodeQuery.html!text';
import controller from './amPassFailCodeQuery.controller';

let amPassFailCodeQueryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amPassFailCodeQueryComponent;