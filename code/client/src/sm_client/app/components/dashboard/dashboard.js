// LINT_TAG 179CA255B077A7C4874EA622F875D03E5FFF90C0FDADBFA5C1FC75342B174E6A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../grid/grid';
import dashboardComponent from './dashboard.component';
import DashboardService from './dashboard.svc';
import DashboardDomain from './dashboard.domain';

let dashboardModule = angular.module('dashboard', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dashboard', {
                url: '/dashboard',
                template: '<dashboard></dashboard>'
            });
    })
    .directive('dashboard', dashboardComponent)
    .factory('DashboardService', DashboardService.factory)
    .factory('DashboardDomain', DashboardDomain.factory);

export default dashboardModule;
