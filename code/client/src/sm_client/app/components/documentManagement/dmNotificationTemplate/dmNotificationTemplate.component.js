// LINT_TAG 6BFBCA37312415BC079CECC1F9FA302097B102581D7FB3706E798B5172698268
'use strict';
import template from './dmNotificationTemplate.html!text';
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
