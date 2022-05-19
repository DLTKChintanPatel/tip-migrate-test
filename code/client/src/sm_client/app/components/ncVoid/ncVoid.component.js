// LINT_TAG F4B23A12C6F48EEBFB4245CF13BB63ADFCA379206F85B385D7C3AB5E4C9076F1
'use strict';
import template from './ncVoid.html-modified.js';
import controller from './ncVoidState.controller';

let NcVoidComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default NcVoidComponent;