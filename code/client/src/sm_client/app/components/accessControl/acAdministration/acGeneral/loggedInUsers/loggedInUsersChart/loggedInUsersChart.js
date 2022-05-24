// LINT_TAG D51C1EFD9562A388A57C76F3046F892AEEB960734F4AA634006F242BF8D7E2A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../../grid/grid';
import messageDialogBox from '../../../../../messageDialogBox/messageDialogBox';
import loggedInUsersChartComponent from './loggedInUsersChart.component';
import loggedInUsersChartService from './loggedInUsersChart.svc';

let loggedInUsersChart = angular.module('loggedInUsersChart', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loggedinusers.loggedinuserschart', {
                "url":      '/loggedinuserschart',
                "template": '<loggedinuserschart></loggedinuserschart>',
            });
    })
    .directive('loggedinuserschart', loggedInUsersChartComponent)
    .factory('loggedInUsersChartService', loggedInUsersChartService.factory);

export default loggedInUsersChart;