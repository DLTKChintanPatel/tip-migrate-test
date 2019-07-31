// LINT_TAG 4C8998F07ACCD842515037A101E07F9AB796C4779D5AE3CB21A7E5ACD4AD77B8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './exportClassificationFindForm.html!text';
import controller from './exportClassificationFindForm.controller';

let exportClassificationFindFormComponent = function() {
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

export default exportClassificationFindFormComponent;
