// LINT_TAG 2239ABA1913CAAC699B7F05446439B544D408634989590F6CC7CB250519205CB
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