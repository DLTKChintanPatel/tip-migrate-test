// LINT_TAG 9B61AEA623A666A3C4C1B7B6360566A929DFDC245EAF9A8C907B0B75D2DDBA55
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './ca6mPopUp.html-modified.js';
import controller from './ca6mPopUp.controller';

let ca6mPopUpComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default ca6mPopUpComponent;