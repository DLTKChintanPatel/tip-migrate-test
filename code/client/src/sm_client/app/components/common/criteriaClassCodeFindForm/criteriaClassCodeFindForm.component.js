// LINT_TAG 71DB373C746ABD1755F546EFB58E439DDF5318C1D483BC2FDABACA111FF3B9FE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './criteriaClassCodeFindForm.html!text';
import controller from './criteriaClassCodeFindForm.controller';

let criteriaClassCodeFindFormComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '=',

        },
        "bindToController": true
    };
};

export default criteriaClassCodeFindFormComponent;
