// LINT_TAG 5F7DC9D5B0D51B0B3F014C4D490AB50F34AA7D04EE85661410CAD3FB02139
'use strict';

import template from './consumableItem.html-modified.js';
import controller from './consumableItemState.controller';

let consumableItemComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default consumableItemComponent;