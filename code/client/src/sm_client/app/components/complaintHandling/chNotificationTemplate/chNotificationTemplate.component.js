// LINT_TAG E0CA80787847005C6DC94A469BF77B1B822C8FE29668F866F9CD260E98529904
'use strict';
import template from './chNotificationTemplate.html!text';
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
