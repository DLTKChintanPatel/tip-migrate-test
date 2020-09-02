// LINT_TAG EA9D0EBE15AE53B3845A2701F46BA0D3BDEC264B95A7796B139AE96BBCB8F2E0
'use strict';
import template from './warehouseFormView.html!text';
import controller from './warehouseFormView.controller';

let warehouseFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default warehouseFormViewComponent;
