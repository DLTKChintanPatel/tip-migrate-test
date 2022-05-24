// LINT_TAG 35155AC353307FFA6B9DAC45623C3F6D434746C29DCF618F70968879AEDEDD3D
'use strict';
import template from './exportClassificationList.html-modified.js';
import controller from './exportClassificationList.controller';

let exportClassificationListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default exportClassificationListComponent;
