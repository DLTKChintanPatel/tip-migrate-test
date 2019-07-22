// LINT_TAG D0420E072C2189BFCD113385AD071B8C1011987125B27935FEE6318234407512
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