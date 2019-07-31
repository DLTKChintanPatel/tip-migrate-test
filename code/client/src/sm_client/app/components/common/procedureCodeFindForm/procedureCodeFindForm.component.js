// LINT_TAG 71F2CF4597094E98B00D2126A38C1C08270F42EFBDCCD31231B75B12632FE8D2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
//import template from './loginIdFindForm.html!text';
import template from './procedureCodeFindForm.html!text';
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