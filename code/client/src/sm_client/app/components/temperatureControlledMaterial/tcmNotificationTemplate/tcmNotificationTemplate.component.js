// LINT_TAG 963D7980D9623CE223A5B92557EF7E42187B35CFEAB516E85230ED73B12C8A07
'use strict';
import template from './tcmNotificationTemplate.html-modified.js';
import controller from './tcmNotificationTemplate.controller';

const tcmNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcmNotificationTemplateComponent;