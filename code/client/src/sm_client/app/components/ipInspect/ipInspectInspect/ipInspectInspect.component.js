// LINT_TAG 2BA22D5F272E3D34B9E8FA0204147F279C89E05DF16332E649B8DB828E2642C1
'use strict';
import template from './ipInspectInspect.html-modified.js';
import controller from './ipInspectInspect.component';

let ipInspectInspectComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ipInspectInspectComponent;
