// LINT_TAG 2506CECEAAFAAAA5748224F1ED6707A43026C8638ADCA96BC911AFA7F6F4383A
'use strict';

import template from './overwriteSettings.html!text';
import controller from './overwriteSettings.controller';

let overwriteSettingsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default overwriteSettingsComponent;