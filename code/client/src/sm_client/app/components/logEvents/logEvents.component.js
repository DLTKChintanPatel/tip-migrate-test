// LINT_TAG E6B75944B37A7C5780D845DC1B15C043A7E382DECCE721A46C9D06BB5AF0D04
'use strict';
import template from './logEvents.html-modified.js';
import controller from './logEvents.controller';

let logEventsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default logEventsComponent;