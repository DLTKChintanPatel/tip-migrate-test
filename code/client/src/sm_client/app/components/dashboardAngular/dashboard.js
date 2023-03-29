// LINT_TAG D19B2E19A5B19B6E74ECD9EA2AF5C2FCA74A81592F462391379AB692D7F135C3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../grid/grid';
import dashboardComponent from './dashboard.component';
import DashboardService from './dashboard.svc';
import DashboardDomain from './dashboard.domain';
import sfeDashboard from '../sfeDashboard/sfeDashboard';

let dashboardModule = angular.module('dashboard', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap', sfeDashboard.name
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
