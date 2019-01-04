// LINT_TAG A403A698462064B0D3B8FEF13740838E89FF13BE3CA32B8E5A2D8FEB452F2E69
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetRepairComponent from './assetRepair.component';
import 'angular-sanitize';
import assetRepairService from './assetRepair.svc';
import assetRepairQuery from './assetRepairQuery/assetRepairQuery';
import assetRepairList from './assetRepairList/assetRepairList';
import assetRepairFormView from './assetRepairFormView/assetRepairFormView';
import assetRepairDomain from './assetRepair.domain';
import 'angular-ui-sortable';

let assetRepair = angular.module('app.assetrepair', [
    'ui.router',
    'ui.bootstrap',
    assetRepairQuery.name,
    assetRepairList.name,
    assetRepairFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.assetrepair', {
                abstract: false,
                url: '/assetrepair',
                params: {
                    accessType: null,
                },
                template: '<assetrepair></assetrepair>'
            });
    })
.directive('assetrepair', assetRepairComponent)
.factory('assetrepairdomain', assetRepairDomain.factory)
.factory('assetrepairservice', assetRepairService.factory);
export default assetRepair;