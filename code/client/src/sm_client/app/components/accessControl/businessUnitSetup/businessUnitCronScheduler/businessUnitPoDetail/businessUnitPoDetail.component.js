// LINT_TAG 7405604011E9C5E14A3982EABE67F2C49F8E1064777FFD795AB1B05C143D583B
'use strict';
import template from './businessUnitPoDetail.html-modified.js';
import controller from './businessUnitPoDetailState.controller';

let businessUnitPoDetailComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitPoDetailComponent;