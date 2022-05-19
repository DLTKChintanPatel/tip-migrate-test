'use strict';
import template from './ncTypeSetup.html-modified.js';
import controller from './ncTypeSetupState.controller';

let ncTypeSetupComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncTypeSetupComponent;