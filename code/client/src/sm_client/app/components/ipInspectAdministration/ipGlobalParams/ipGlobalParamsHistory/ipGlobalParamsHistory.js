// LINT_TAG 2239ABA1913CAAC699B7F05446439B544D408634989590F6CC7CB250519205CB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipGlobalParamsHistoryComponent from './ipGlobalParamsHistory.component';
import ipGlobalParamsHistoryService from './ipGlobalParamsHistory.svc';

let ipGlobalParamsHistory = angular.module('ipGlobalParamsHistory', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipglobalparams.ipglobalparamshistory', {
                url: '/ipglobalparamshistory',
                template: '<ipglobalparamshistory></ipglobalparamshistory>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('ipglobalparamshistory', ipGlobalParamsHistoryComponent)
.factory('ipGlobalParamsHistoryService', ipGlobalParamsHistoryService.factory);

export default ipGlobalParamsHistory;