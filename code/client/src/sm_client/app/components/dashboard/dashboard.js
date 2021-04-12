// LINT_TAG E64738F3A7E92153658B0901983A049A4D18541C95296C0E8221B44AE0CA0A50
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
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dashboard', {
                "url":      '/dashboard',
                "template": '<dashboard></dashboard>'
            });
    })
    .directive('dashboard', dashboardComponent)
    .factory('DashboardService', DashboardService.factory)
    .factory('DashboardDomain', DashboardDomain.factory);

export default dashboardModule;
