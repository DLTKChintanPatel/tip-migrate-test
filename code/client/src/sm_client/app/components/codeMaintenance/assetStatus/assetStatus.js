// LINT_TAG C524F53C3868A7A9A8A3C418A0C25EBE743379273D9C183CF01AD02493D32C40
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