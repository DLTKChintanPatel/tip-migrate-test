'use strict';
import template from './smCurrentRating.html-modified.js';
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
