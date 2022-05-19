// LINT_TAG 23F2701C432CD25B2FF9A452C0CB73C842C01BBF665830D2242AE79D03BDC69
'use strict';

import template from './apqTypeActivation.html-modified.js';
import controller from './apqTypeActivation.controller';

let apqTypeActivationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqTypeActivationComponent;