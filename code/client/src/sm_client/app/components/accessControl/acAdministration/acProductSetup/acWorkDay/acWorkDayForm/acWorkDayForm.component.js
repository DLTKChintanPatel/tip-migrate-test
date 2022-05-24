// LINT_TAG 62178326F7A702716BFF5F7F665D53C21F34A8D5B034DA68A8F61C22B7768584
'use strict';
import template from './acWorkDayForm.html-modified.js';
import controller from './acWorkDayForm.controller';

let acWorkDayFormComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default acWorkDayFormComponent;