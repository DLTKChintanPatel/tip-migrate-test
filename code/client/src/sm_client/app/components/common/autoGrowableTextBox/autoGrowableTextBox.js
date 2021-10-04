// LINT_TAG 42C985A2F4D08E83BC78604B01C1D2C6DEADAF6D85BE744F062929C38B520A4B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import autoGrowableTextBoxComponent from './autoGrowableTextBox.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';

let autoGrowableTextBoxModule = angular.module('tipAutoGrowableTextBox', [])
    .directive('tipAutoGrowableTextBox', autoGrowableTextBoxComponent);

export default autoGrowableTextBoxModule;
