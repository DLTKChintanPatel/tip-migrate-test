// LINT_TAG 4C4CFA0839F9F3FBAC178B529AEB26D1EF0058767B29B962A2E0C80FD8A39D4B
'use strict';
import template from './apqStatusPresentationModal.html-modified.js';
import controller from './apqStatusPresentationModal.controller';

let apqStatusPresentationModalComponent = function () {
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

export default apqStatusPresentationModalComponent;