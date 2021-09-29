// LINT_TAG E2277C9AF0501EA9B7C2191057C049DEA3A3FD648FAC653A939C294881253CF2
'use strict';
import template from './cmProcessing.html!text';
import controller from './cmProcessing.controller';

let cmProcessingComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmProcessingComponent;
