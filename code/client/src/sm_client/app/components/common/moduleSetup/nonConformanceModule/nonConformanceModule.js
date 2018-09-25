// LINT_TAG 739768DB96FC80602A4FB403033B29F65CC358A351D247438465BB2752E97777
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