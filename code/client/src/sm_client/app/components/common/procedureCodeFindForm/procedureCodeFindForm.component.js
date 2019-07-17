// LINT_TAG 4A2096AA2AE350A2B47DFBE17AF8B3F118C986D23CE7439D86BEE84C6A45249D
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