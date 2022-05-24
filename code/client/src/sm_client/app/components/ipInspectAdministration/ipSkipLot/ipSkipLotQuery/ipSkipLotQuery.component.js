// LINT_TAG 6B2E395ECB28A113FDE8ED63F98EDDD05C96F05141B85AB73FDCBF8CAD235966
'use strict';
import template from './ipSkipLotQuery.html-modified.js';
import controller from './ipSkipLotQuery.controller';

let ipSkipLotQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ipSkipLotQueryComponent;
