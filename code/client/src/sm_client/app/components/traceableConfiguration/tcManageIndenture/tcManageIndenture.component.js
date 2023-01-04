// LINT_TAG 4120FEAA980BFF4CB0D626C68FFE8A926CB4A9011F615BFECD4F444014B3E9C8
'use strict';
import template from './tcManageIndenture.html-modified.js';
import controller from './tcManageIndenture.controller';

let tcManageIndentureComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcManageIndentureComponent;