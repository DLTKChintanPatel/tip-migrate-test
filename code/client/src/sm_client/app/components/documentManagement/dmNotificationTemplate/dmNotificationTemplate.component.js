// LINT_TAG CF97E79B81D8C8BF8430D1A8774601DF2C6187FCEF08CE72A226E00BEEE522A6
'use strict';
import template from './dmNotificationTemplate.html-modified.js';
import controller from './dmNotificationTemplate.controller';

const dmNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default dmNotificationTemplateComponent;
