// LINT_TAG B322CC3F391FAF44C5E7ACB2393586A46C3C61FCCB85647E5AAF2AD44E91B352
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './caSupplierRecoverPopUp.html-modified.js';
import controller from './caSupplierRecoveryPopUp.controller';

let caSupplierRecoveryPopUpComponent = function() {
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

export default caSupplierRecoveryPopUpComponent;