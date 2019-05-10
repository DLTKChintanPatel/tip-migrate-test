// LINT_TAG 243027DB6A16CC5BC0EFA37640943DFD3CF44CCAB142BD6D9D4F252021E84A9F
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
