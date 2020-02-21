
'use strict';
import template from './gtNotificationTemplate.html!text';
import controller from './gtNotificationTemplate.controller';

const gtNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default gtNotificationTemplateComponent;