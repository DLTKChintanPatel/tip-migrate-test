// LINT_TAG D5A76FCBF1E6641C33B269BD9BD07557C650A957B4CA1DE18C082BDF237A4B3C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import template from './tipqaUiLabel.html!text';
import controller from './tipqaUiLabel.controller';

let tipqaUiLabelComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "element":                 "=",
            "lang":                    "=",
            "parentSelector":          "@",
            "siblingSelectorToNegate": "@",
            "extraSpace":              "@"
        },
        "bindToController": true
    };
};

export default tipqaUiLabelComponent;
