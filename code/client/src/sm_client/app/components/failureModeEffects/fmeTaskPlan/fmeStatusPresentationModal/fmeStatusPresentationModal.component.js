// LINT_TAG AAD991C701FB2CD8D7679173364676F3DAAE5D7EEF7BF885BC6DBB28F707FDFE
'use strict';
import template from './fmeStatusPresentationModal.html!text';
import controller from './fmeStatusPresentationModal.controller';

let fmeStatusPresentationModalComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang": "<"
        },
        "bindToController": true
    };
};

export default fmeStatusPresentationModalComponent;