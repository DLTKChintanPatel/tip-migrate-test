// LINT_TAG BAE9471193902D22ED2D3A1639943CCFB0B34B221C16C7059F26BD544E8122EE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './massReassCommForNcCa.html-modified.js';
import controller from './massReassCommForNcCa.controller';

let massReassCommForNcCaComponent = function() {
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

export default massReassCommForNcCaComponent;
