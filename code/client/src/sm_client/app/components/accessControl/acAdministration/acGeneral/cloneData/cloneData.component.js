// LINT_TAG 2740C6B5AAE9966BB87ECA642ED62CFB3AAD695E85A9D6ECDCA04712A56181F1
'use strict';
import template from './cloneData.html-modified.js';
import controller from './cloneDataState.controller';

let cloneDataComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cloneDataComponent;