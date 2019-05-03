// LINT_TAG 565BD35E0D9223C37FE6BE35984E1E33FE30DF62B3C67BC6AA2E0F7249B925FD
'use strict';
import template from './productGroup.html!text';
import controller from './productGroupState.controller';

let productGroupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default productGroupComponent;
