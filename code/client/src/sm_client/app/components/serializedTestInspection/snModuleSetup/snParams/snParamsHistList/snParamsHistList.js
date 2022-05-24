// LINT_TAG 55779E2B8013B3CAE51C069103B195E23059809E2A8712C8AF7C704DF6C73E3B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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