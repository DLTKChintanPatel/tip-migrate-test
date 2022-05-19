// LINT_TAG 8F9AAC6844635CD1466BC3CF2997F7B5606597E50B5F07A29715C91B7E60CECE
'use strict';
import template from './failureModeQuery.html-modified.js';
import controller from './failureModeQuery.controller';

let failureModeQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default failureModeQueryComponent;
