// LINT_TAG 7514F76CF9753C03E57D0F1BE3D60352C762496A0E06469BCC26B47C681CC2D9

'use strict';

import template from './ncReportsAging.html!text';
import controller from './ncReportsAging.controller';

let ncReportsAgingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncReportsAgingComponent;