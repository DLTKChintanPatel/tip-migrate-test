// LINT_TAG 3C043DA1885645E6A15FC62A01E96F9894B3DCABBD5A6C251C40DBDE44EC4BE2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
//import template from './loginIdFindForm.html-modified.js';
import template from './procedureCodeFindForm.html-modified.js';
//import controller from './loginIdFindForm.controller';
import controller from './procedureCodeFindForm.controller';

//let loginIdFindFormComponent = function(){
let procedureCodeFindFormComponent = function() {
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

//export default loginIdFindFormComponent;
export default procedureCodeFindFormComponent;