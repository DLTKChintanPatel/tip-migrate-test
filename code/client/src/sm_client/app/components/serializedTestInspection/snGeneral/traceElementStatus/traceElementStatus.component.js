// LINT_TAG 7BA741E692861C88AD1DBABC1FF97AE4B3FFD074F509F944BC160766406D1B06
'use strict';
import template from './traceElementStatus.html-modified.js';
import controller from './traceElementStatusState.controller';

let traceElementStatusComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default traceElementStatusComponent;
