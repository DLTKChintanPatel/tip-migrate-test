// LINT_TAG F3B4C23F07F3F643E2FD8603BEF32A72940CD02FD2D55D8A83FEE657A4EF8F3C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './findFormSaveQuery.html-modified.js';
import controller from './findFormSaveQuery.controller';

let findFormSaveQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":         '=',
            "findformname": '=',
            "pagescope":    '=',

        },
        "bindToController": true
    };
};

export default findFormSaveQueryComponent;