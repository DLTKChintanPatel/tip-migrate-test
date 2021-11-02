// LINT_TAG DDF1816F2178E52C281D291E1A3A3AFC1B7126063D28D8029D07EB2308DE72C0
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
            "extraSpace":              "@",
            "alternateLabelId":        "="
        },
        "bindToController": true
    };
};

export default tipqaUiLabelComponent;
