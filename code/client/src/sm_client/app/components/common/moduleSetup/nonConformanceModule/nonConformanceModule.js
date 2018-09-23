// LINT_TAG 951028B96096EF4FC5DCBFF1135554C133454024E2E1D6A7D9FD1BC556A3F3CB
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