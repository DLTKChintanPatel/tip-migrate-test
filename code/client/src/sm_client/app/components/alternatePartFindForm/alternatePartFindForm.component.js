// LINT_TAG BBC53A1785D98BFCB382F18D76E1AAF5E354FD34C866DB53B3AC15C2A647401D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './alternatePartfindForm.html!text';
import controller from './alternatePartfindForm.controller';

let alternatePartFindFormComponent = function() {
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

export default alternatePartFindFormComponent;
