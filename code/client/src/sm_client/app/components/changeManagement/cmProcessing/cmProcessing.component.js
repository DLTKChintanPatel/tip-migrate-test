// LINT_TAG 47040A226D77965ECCE4A37D710F44D7F9D62463AF8C7C711E0BF5AEAAC7CAB0
'use strict';
import template from './cmProcessing.html-modified.js';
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
