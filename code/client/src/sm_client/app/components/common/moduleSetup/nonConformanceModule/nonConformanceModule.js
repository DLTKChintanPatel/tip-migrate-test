// LINT_TAG FE087FD4E21A5F5997B0CF4BEFCBC7EBB3C479558B1F42DF758FCAD62527A0FC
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