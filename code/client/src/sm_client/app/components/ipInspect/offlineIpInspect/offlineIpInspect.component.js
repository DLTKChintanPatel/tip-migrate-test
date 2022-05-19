// LINT_TAG 15401D3ECB93332C5E9D7E2862409344A677A221AF374C0F077AD0D091EDAE80
'use strict';

import template from './offlineIpInspect.html-modified.js';
import controller from './offlineIpInspect.controller';

let offlineIpInspectComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default offlineIpInspectComponent;