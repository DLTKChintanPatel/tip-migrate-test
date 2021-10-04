// LINT_TAG E9E76628A1079A2AA70C0CDE5F470226B0BFAE2912FD7CCBD7BBA13F0BB90A95
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import template from './autoGrowableTextBox.html!text';
import controller from './autoGrowableTextBox.controller';

let autoGrowableTextBoxComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            'elementId':      "@",
            'maxWidth':       "@", // number
            'minWidth':       "@", // number
            'widthInUnit':    "@", // % or px
            'parentSelector': '<',
            "className":      "@",
            "blurOnEnter":    '<',
            'ngModel':        "=?",
            "onValueChanged": '&ngChange', // ng-change: regular ng-change
            "onFocusOut":     '&ngBlur', // ng-blur: regular ng-blur
        },
        "bindToController": true
    };
};

export default autoGrowableTextBoxComponent;
