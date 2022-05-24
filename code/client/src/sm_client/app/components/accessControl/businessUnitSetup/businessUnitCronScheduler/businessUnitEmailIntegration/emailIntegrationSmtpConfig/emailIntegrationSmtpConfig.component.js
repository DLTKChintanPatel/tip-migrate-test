// LINT_TAG 9BCD4D8796F08F6E659B4C0C0ACDF638B106480DF4D3FF7F475F40C82F53F180
'use strict';
import template from './emailIntegrationSmtpConfig.html-modified.js';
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