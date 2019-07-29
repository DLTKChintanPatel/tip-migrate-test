// LINT_TAG BD9227E02BCC3635BC58C34498770FEDE4083345A24DCB5963748FD159031EDC
'use strict';
import template from './ncNotificationTemplate.html!text';
import controller from './ncNotificationTemplate.controller';

const ncNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncNotificationTemplateComponent;