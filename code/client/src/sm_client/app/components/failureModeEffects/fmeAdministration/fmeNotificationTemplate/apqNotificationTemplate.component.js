// LINT_TAG D8D8E46C2B0B8446444FFD100531BCA55DDB507DF637533F83B2AF00FF815151
'use strict';
import template from './fmeNotificationTemplate.html!text';
import controller from './fmeNotificationTemplate.controller';

const fmeNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeNotificationTemplateComponent;