// LINT_TAG E7F322F5C824443AC1D2A4EFD5DBEA7465A65BB04E8EACF7E6D5D38BB28143AE
'use strict';
import template from './letterDistributionFormView.html!text';
import controller from './letterDistributionFormView.controller';

let letterDistributionFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default letterDistributionFormViewComponent;