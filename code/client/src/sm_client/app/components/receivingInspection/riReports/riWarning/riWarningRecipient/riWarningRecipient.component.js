// LINT_TAG FCD90BF317E0517A048FE9263DEBBC0B0B132AECF42183C2DA26245D6BB95572
'use strict';

import template from './riWarningRecipient.html!text';
import controller from './riWarningRecipient.controller';

let riWarningRecipientComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riWarningRecipientComponent;