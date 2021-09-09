// LINT_TAG 3DD3795F7BAD2CE32CD3F6CC415275243781076014EA6F84539D0E3C9001EF9B
'use strict';
import template from './cmStatusPresentationModal.html!text';
import controller from './cmStatusPresentationModal.controller';

let cmStatusPresentationModalComponent = function () {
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

export default cmStatusPresentationModalComponent;