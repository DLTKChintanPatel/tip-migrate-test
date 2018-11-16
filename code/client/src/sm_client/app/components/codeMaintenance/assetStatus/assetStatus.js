// LINT_TAG CE583C76242A200B1C5D9FBE4A431B717974F8D787E03F6BE31EAA31251D3A56
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetStatusComponent from './assetStatus.component';
import 'angular-sanitize';
import assetStatusService from './assetStatus.svc';
import assetStatusQuery from './assetStatusQuery/assetStatusQuery';
import assetStatusList from './assetStatusList/assetStatusList';
import assetStatusFormView from './assetStatusFormView/assetStatusFormView';
import assetStatusDomain from './assetStatus.domain';
import 'angular-ui-sortable';

let assetStatus = angular.module('assetstatus', [
    'ui.router',
    'ui.bootstrap',
    assetStatusQuery.name,
    assetStatusList.name,
    assetStatusFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.assetstatus', {
                abstract: false,
                url: '/assetstatus',
                params: {
                    accessType: null,
                },
                template: '<assetstatus></assetstatus>'
            });
    })
.directive('assetstatus', assetStatusComponent)
.factory('assetstatusdomain', assetStatusDomain.factory)
.factory('assetstatusservice', assetStatusService.factory);
export default assetStatus;