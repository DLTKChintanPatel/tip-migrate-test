// LINT_TAG CCA83781F2FE7BF595BFFE1036719502967413EDB880BD9068310773D4388DFF
'use strict';

import template from './overwriteSettings.html-modified.js';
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