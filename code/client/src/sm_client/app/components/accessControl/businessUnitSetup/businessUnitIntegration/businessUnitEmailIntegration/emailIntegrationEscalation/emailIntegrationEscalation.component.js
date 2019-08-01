// LINT_TAG C9786C404954E369C14DF65C18455CA0891D8D50E443923BD9A16B256289EA31
'use strict';
import template from './emailIntegrationEscalation.html!text';
import controller from './emailIntegrationEscalation.controller';

let emailIntegrationEscalationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default emailIntegrationEscalationComponent;