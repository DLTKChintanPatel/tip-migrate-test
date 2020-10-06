// LINT_TAG 510F47949A726F081295984B9D76EC5D8AFCC02615D8653A09C2C95EEBF2757E
'use strict';
import template from './letterDistributionList.html!text';
import controller from './letterDistributionList.controller';

let letterDistributionListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default letterDistributionListComponent;
