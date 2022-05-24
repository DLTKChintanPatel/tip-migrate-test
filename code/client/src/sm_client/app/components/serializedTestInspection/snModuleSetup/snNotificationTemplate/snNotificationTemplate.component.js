// LINT_TAG 5B6B499C24E03EB0D3926114F04438A0CAA334BAD7D8DCE61A8EA54C8186B20C
'use strict';
import template from './snNotificationTemplate.html-modified.js';
import controller from './snNotificationTemplate.controller';

const snNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default snNotificationTemplateComponent;