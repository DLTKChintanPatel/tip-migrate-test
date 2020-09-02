// LINT_TAG 4B129FE989A53FB1D9DDC48E8A49B4C241C73535D1A260782974B70329405721
'use strict';
import template from './warehouse.html!text';
import controller from './warehouseState.controller';

let warehouseComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default warehouseComponent;