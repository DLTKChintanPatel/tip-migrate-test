// LINT_TAG CE663CCDA88BE3294DD2E9522E2B9E1F2910DCE637C196ACA6AA023A5BF7A09A
'use strict';
import template from './importExportBuSettings.html-modified.js';
import controller from './importExportBuSettingsState.controller';

let importExportBuSettingsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default importExportBuSettingsComponent;