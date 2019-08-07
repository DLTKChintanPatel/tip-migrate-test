// LINT_TAG 9DC0ED5D7E757E28FC7067F025D1DE0B995F282A697ABB18A48C464FA2915F75
'use strict';
import template from './caNotificationTemplate.html!text';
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