'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import pivotGridComponent from './pivotGrid.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';

let pivotGridModule = angular.module('pivotgrid', [
    'ui.router', 'ui.bootstrap', 'app.common'
])
.directive('tippivotgrid', pivotGridComponent);

export default pivotGridModule;