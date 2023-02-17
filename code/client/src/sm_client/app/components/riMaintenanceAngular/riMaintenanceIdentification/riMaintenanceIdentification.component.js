// LINT_TAG DE93F811F3C8C79981794680BFA8DB54A2CDAFD901A8A13972381A5914D00F6F
'use strict';
import template from './riMaintenanceIdentification.html-modified.js';
import controller from './riMaintenanceIdentification.controller';

let riMaintenanceIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riMaintenanceIdentificationComponent;
