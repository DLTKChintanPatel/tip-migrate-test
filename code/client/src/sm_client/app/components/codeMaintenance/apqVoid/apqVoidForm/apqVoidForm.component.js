// LINT_TAG A8150B5189B227100B63BFF764D56E77627758BB6222344F1899F3D8AE753A29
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