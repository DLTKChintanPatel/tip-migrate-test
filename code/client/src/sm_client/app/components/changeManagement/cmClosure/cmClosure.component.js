// LINT_TAG B0E6095100C589286FE3815B0FB320715BD9CB38E6880C7E67EA510886BE48DF
'use strict';
import template from './cmClosure.html-modified.js';
import controller from './cmClosure.controller';

let cmClosureComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmClosureComponent;
