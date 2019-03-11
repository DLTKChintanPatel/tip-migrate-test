// LINT_TAG 1CD647D37AF00927FC30D9409CD79066CF63D0972215970B4A2832CBD234BA01
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import snParamsHistListComponent from './snParamsHistList.component';
import snParamsHistListService from './snParamsHistList.svc';

let snParamsHistList = angular.module('snParamsHistList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamshistlist', {
                url: '/snparamshistlist',
                template: '<snparamshistlist></snparamshistlist>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('snparamshistlist', snParamsHistListComponent)
.factory('snParamsHistListService', snParamsHistListService.factory);

export default snParamsHistList;