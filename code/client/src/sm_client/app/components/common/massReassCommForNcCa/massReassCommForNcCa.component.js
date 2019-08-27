// LINT_TAG FA5EE3EBC8DA04BE85BC7144D386BF631311479D2605402C5630C7F68AB5A294
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './massReassCommForNcCa.html!text';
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
