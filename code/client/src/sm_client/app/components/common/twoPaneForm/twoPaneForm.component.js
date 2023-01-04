'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './twoPaneForm.html-modified.js';
import controller from './twoPaneForm.controller';

let twoPaneFormComponent = function () {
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

export default twoPaneFormComponent;