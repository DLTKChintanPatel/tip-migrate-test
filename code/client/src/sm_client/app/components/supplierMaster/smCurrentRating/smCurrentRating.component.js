// LINT_TAG 37CFACB90DB442EAD6EE21B3014C09F23E5D6E83FD2E6BF714552CD3A5B71E6B
'use strict';
import template from './smCurrentRating.html!text';
import controller from './smCurrentRating.controller';

let smCurrentRatingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default smCurrentRatingComponent;
