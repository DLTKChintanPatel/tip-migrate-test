// LINT_TAG 21D168DBC35D8C43072EF29A8521E74ADF0F219691AC3FFFC5A6BD01D617367D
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
