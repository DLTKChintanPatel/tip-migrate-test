// LINT_TAG A1AA27EB0E8EB1B57E5E71E5DD93E05A87567926FA263A407D416E589B8B901B
'use strict';
import template from './endUsePartModelList.html-modified.js';
import controller from './endUsePartModelList.controller';

let endUsePartModelListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default endUsePartModelListComponent;
