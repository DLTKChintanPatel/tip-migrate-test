// LINT_TAG 1AF68FEAB01C6CF87A266E30D2BFBD1B3AC7FE2BD2BE720D0241357B80029299
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './stepOrderFindForm.html-modified.js';
import controller from './stepOrderFindForm.controller';

let stepOrderFindFormComponent = function() {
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

export default stepOrderFindFormComponent;
