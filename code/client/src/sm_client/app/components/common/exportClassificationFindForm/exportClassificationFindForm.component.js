// LINT_TAG BA21035AFB95D5CA2B34722D6B6160A44592936BAEE84943F4A5169FA7B2EA15
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './exportClassificationFindForm.html-modified.js';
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
