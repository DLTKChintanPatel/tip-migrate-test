// LINT_TAG E5DD7E951285EB4B7A45C16F9396F073C206E558C2E74F557068488BEF8D4035
'use strict';

import template from './potentialAreasOfImpactFormView.html-modified.js';
import controller from './potentialAreasOfImpactFormView.controller';

let potentialAreasOfImpactFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default potentialAreasOfImpactFormViewComponent;
