// LINT_TAG 6F79387C9CBAA2C8BC7CFD941DD71052E8FF9A6B617453E4D178D7EA30201395
'use strict';

import template from './riWarningRecipient.html-modified.js';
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