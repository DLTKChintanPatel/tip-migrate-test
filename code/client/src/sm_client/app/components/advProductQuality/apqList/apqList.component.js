// LINT_TAG E9DE89822EF3A7D11AFBDA6B64D68BBF5D28D54FBDC6917E732A81452D55958C
'use strict';
import template from './apqList.html-modified.js';
import controller from './apqList.controller';

let apqListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqListComponent;