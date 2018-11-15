// LINT_TAG 4B46783AE5AD43A413F38C8DD8229CDDF06D40C7BA1F00C8BEF002748AB56F3D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetStatusComponent from './assetStatus.component';
import 'angular-sanitize';
import assetStatusService from './assetStatus.svc';
import assetstatusQuery from './assetStatusQuery/assetStatusQuery';
import assetStatusList from './assetStatusList/assetStatusList';
import assetStatusFormView from './assetStatusFormView/assetStatusFormView';
import assetStatusDomain from './assetStatus.domain';

import 'angular-ui-sortable';

let assetStatus = angular.module('app.assetstatus', [
    'ui.router',
    'ui.bootstrap',
    assetstatusQuery.name,
    assetStatusList.name,
    assetStatusFormView.name
    
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetstatus', {
                abstract: true,
                url: '/assetstatus',
                template: '<assetstatus></assetstatus>'
            });
    })
.directive('assetstatus', assetStatusComponent)
.factory('assetstatusdomain', assetStatusDomain.factory)
.factory('assetstatusservice', assetStatusService.factory);
export default assetStatus;