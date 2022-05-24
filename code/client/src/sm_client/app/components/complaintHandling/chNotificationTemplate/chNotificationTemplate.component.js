// LINT_TAG FA776EDE4BD86D0CD6F18D017AAA149CFD20B97D787A04C13BA8AB88DD5D1373
'use strict';
import template from './chNotificationTemplate.html-modified.js';
import controller from './chNotificationTemplate.controller';

const chNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chNotificationTemplateComponent;
