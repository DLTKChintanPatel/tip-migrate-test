// LINT_TAG 16A1DDA9549D7A33C63FF546879D8BEEF9B587A697795EB31236116ECE03C039
'use strict';

import template from './apqVoidForm.html!text';
import controller from './apqVoidForm.controller';

let apqVoidFormComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqVoidFormComponent;