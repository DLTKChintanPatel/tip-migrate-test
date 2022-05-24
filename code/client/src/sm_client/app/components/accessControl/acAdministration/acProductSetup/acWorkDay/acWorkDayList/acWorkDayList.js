// LINT_TAG 38F4D671FE9AA000E3972FBEA3509BA8BF26D59062437544166037994AB5A7F6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../../grid/grid';
import acWorkDayListComponent from './acWorkDayList.component';
import acWorkDayListService from './acWorkDayList.svc';

let acWorkDayList = angular.module('acworkdaylist', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.acworkday.acworkdaylist', {
                url: '/acworkdaylist',
                template: '<acworkdaylist></acworkdaylist>'
            });
    })
.directive('acworkdaylist', acWorkDayListComponent)
.factory('acWorkDayListService', acWorkDayListService.factory);

export default acWorkDayList;