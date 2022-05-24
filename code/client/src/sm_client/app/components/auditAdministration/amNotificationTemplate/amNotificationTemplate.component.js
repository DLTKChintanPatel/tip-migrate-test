// LINT_TAG 6C17FC2DC6CDF1A655FA316157531583203F02C393D69193AE1D66759D9AD539
'use strict';
import template from './amNotificationTemplate.html-modified.js';
import controller from './amNotificationTemplate.controller';

const amNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default amNotificationTemplateComponent;