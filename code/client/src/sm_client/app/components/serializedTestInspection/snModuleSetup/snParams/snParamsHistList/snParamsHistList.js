// LINT_TAG 2A736427B81D91C9229DBB8C5F7EB369D4208EC5F849146D058193F8AB314C4C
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