// LINT_TAG 2E35F2E86E4F3E839BAE4909070001120B1815DE0212552EC0A8F9B7D10987C5
'use strict';
import template from './caNotificationTemplate.html-modified.js';
import controller from './caNotificationTemplate.controller';

const caNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caNotificationTemplateComponent;