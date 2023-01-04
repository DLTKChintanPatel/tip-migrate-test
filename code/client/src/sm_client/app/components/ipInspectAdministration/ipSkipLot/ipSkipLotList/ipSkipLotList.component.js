// LINT_TAG FA8530E3A5F63888A5BDDB26DBF7613D42DBEC3731BA3BDE53E74273BA678D43
'use strict';
import template from './ipSkipLotList.html-modified.js';
import controller from './ipSkipLotList.controller';

let ipSkipLotListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ipSkipLotListComponent;
