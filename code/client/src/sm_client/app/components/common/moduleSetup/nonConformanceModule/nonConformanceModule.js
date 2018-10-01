// LINT_TAG 47F84A150F70EE825774469CF5461DF82B86EBDC41CA6933BD20E497D039DEC8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import nonConformanceModuleComponent from './nonConformanceModule.component';

let nonConformanceModule = angular.module('nonConformanceModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('nonconformancemodule', nonConformanceModuleComponent);

export default nonConformanceModule;