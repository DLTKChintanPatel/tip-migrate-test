// LINT_TAG BFE28F11818EB1692AE9FFC98A18DBED5A7608B29BCA48CDABEF908493BDD5A4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './failureModeFindForm.html-modified.js';
import controller from './failureModeFindForm.controller';

let failureModeFindFormComponent = function() {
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

export default failureModeFindFormComponent;