// LINT_TAG A3B1CF493B1409BD8AD3EB525285D84ECB1C641EFC0FFFBACBE236E2D6681806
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
            "element":        "=",
            "lang":           "=",
            "parentSelector": "@",
        },
        "bindToController": true
    };
};

export default tipqaUiLabelComponent;
