// LINT_TAG C54A6136070A9AFD9113877C23EB4A5F026E4FEEB1B6A875F7CD52E24B4C8A7F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import template from './autoGrowableTextBox.html-modified.js';
import controller from './autoGrowableTextBox.controller';

let autoGrowableTextBoxComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            'elementId':               "@",
            'maxWidth':                "@", // number
            'minWidth':                "@", // number
            'widthInUnit':             "@", // % or px
            'parentSelector':          '<',
            "className":               "@",
            "blurOnEnter":             '<',
            'ngModel':                 "=?",
            "onValueChanged":          '&ngChange', // ng-change: regular ng-change
            "onFocusOut":              '&ngBlur', // ng-blur: regular ng-blur
            "siblingSelectorToNegate": "@",
            "extraSpace":              "@"
        },
        "bindToController": true
    };
};

export default autoGrowableTextBoxComponent;
