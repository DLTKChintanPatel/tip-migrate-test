// LINT_TAG C4B3C77A70729AE66A7119D2E5770DC090E1FDF87F3698C3C75AF7790A83B232
'use strict';
import template from './sampleAdjustList.html-modified.js';
import controller from './sampleAdjustList.controller';

let sampleAdjustListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sampleAdjustListComponent;
