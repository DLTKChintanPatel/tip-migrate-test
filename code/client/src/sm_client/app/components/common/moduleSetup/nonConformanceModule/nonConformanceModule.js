// LINT_TAG 2C6A8DD2647AD2B3E98D62964D6FC430A6B453E5102B0AF6710BBFD29C17D146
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