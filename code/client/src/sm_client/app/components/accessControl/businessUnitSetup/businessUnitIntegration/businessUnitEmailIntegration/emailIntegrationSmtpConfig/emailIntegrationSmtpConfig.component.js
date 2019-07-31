// LINT_TAG ED57896D8A55DD33497BE05BC795214FF3B6ADCD2246CC450BBDD5ABC2887254
'use strict';
import template from './emailIntegrationSmtpConfig.html!text';
import controller from './emailIntegrationSmtpConfig.controller';

let emailIntegrationSmtpConfigComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default emailIntegrationSmtpConfigComponent;